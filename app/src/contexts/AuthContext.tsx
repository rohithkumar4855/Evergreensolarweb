import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { User, Profile } from '../types';

const PROFILE_FETCH_TIMEOUT_MS = 10000;

const normalizeEmail = (email: unknown) =>
  typeof email === 'string' ? email.trim().toLowerCase() : '';

const isAllowedAdminEmail = (email: string, allowedEmails: string[]) => {
  const normalized = normalizeEmail(email);
  return allowedEmails.includes(normalized);
};

const mergeEmails = (...emailLists: string[][]) => {
  const merged = new Set<string>();
  emailLists.flat().forEach((email) => {
    const normalized = normalizeEmail(email);
    if (normalized) {
      merged.add(normalized);
    }
  });
  return Array.from(merged);
};

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  requestPasswordReset: (email: string) => Promise<{ error: Error | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Fetch profile with a timeout to prevent hanging
async function fetchProfileSafe(
  userId: string,
  timeoutMs = PROFILE_FETCH_TIMEOUT_MS
): Promise<Profile | null> {
  try {
    const fetchPromise = supabase!
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    const timeoutPromise = new Promise<{ data: null; error: Error }>((resolve) =>
      setTimeout(
        () => resolve({ data: null, error: new Error('Profile fetch timed out') }),
        timeoutMs
      )
    );
    const { data, error } = await Promise.race([fetchPromise, timeoutPromise]);
    if (error) {
      console.warn('Profile fetch error:', error.message);
      return null;
    }
    return data as Profile;
  } catch (err) {
    console.warn('Profile fetch failed:', err);
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [allowedAdminEmails, setAllowedAdminEmails] = useState<string[]>([]);
  // Track in-flight profile fetch so we don't double-fetch
  const profileFetchRef = useRef<string | null>(null);

  const hasAuthClient = Boolean(supabase && typeof (supabase as any).auth === 'object');

  const loadAllowedAdminEmails = async () => {
    if (!hasAuthClient) {
      setAllowedAdminEmails([]);
      return [];
    }

    try {
      const { data, error } = await supabase!
        .from('admin_reset_emails' as any)
        .select('email')
        .eq('is_active', true);

      if (error) throw error;

      const emails = mergeEmails(
        ((data || []) as Array<{ email?: string | null }>).map((row) => row.email || '')
      );
      setAllowedAdminEmails(emails);
      return emails;
    } catch (error) {
      console.warn('Failed to read admin reset emails:', error);
      return [];
    }
  };

  useEffect(() => {
    void loadAllowedAdminEmails();
  }, [hasAuthClient]);

  // Whenever user.id changes, fetch their profile in the background
  useEffect(() => {
    if (!user?.id || !hasAuthClient) return;
    if (profileFetchRef.current === user.id) return; // already fetching/fetched
    profileFetchRef.current = user.id;

    fetchProfileSafe(user.id).then((profileData) => {
      const emailAllowed = user.email ? isAllowedAdminEmail(user.email, allowedAdminEmails) : false;
      setProfile(profileData);
      setUser((prev) =>
        prev ? { ...prev, is_admin: profileData?.is_admin ?? emailAllowed } : null
      );
      setIsLoading(false);
    });
  }, [user?.id, user?.email, hasAuthClient, allowedAdminEmails]);

  // Refresh profile (callable externally)
  const refreshProfile = async () => {
    if (!user?.id) return;
    profileFetchRef.current = null; // reset so fetch runs again
    const profileData = await fetchProfileSafe(user.id);
    const emailAllowed = user.email ? isAllowedAdminEmail(user.email, allowedAdminEmails) : false;
    setProfile(profileData);
    setUser((prev) =>
      prev ? { ...prev, is_admin: profileData?.is_admin ?? emailAllowed } : null
    );
  };

  // Bootstrap: check session once on mount, then subscribe to auth changes
  useEffect(() => {
    if (!hasAuthClient) {
      setUser(null);
      setProfile(null);
      setIsLoading(false);
      return;
    }

    // ── Real Supabase mode ────────────────────────────────────────────────────
    // Check existing session on page load
    supabase!.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const emailAllowed = isAllowedAdminEmail(session.user.email || '', allowedAdminEmails);
        setUser({
          id: session.user.id,
          email: session.user.email!,
          is_admin: emailAllowed,
          full_name: session.user.user_metadata?.full_name || null,
        });
        // isLoading=false will be set by the profile useEffect above
      } else {
        setIsLoading(false);
      }
    }).catch(() => setIsLoading(false));

    // Subscribe to auth state changes — SYNCHRONOUS only, no awaiting inside
    const { data: { subscription } } = supabase!.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          const emailAllowed = isAllowedAdminEmail(session.user.email || '', allowedAdminEmails);
          profileFetchRef.current = null; // allow profile re-fetch
          setUser({
            id: session.user.id,
            email: session.user.email!,
            is_admin: emailAllowed,
            full_name: session.user.user_metadata?.full_name || null,
          });
          // isLoading=false is handled by the profile useEffect
        } else {
          profileFetchRef.current = null;
          setUser(null);
          setProfile(null);
          setIsLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [hasAuthClient, allowedAdminEmails]);

  // Sign in
  const signIn = async (email: string, password: string) => {
    if (!hasAuthClient) {
      setIsLoading(false);
      return { error: new Error('Supabase is not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.') };
    }

    // ── Real Supabase mode ─────────────────────────────────────────────────────
    try {
      setIsLoading(true);

      // Race signIn against a timeout so it never hangs forever
      const authResult = await Promise.race([
        supabase!.auth.signInWithPassword({ email, password }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Login timed out. Please try again.')), 15000)
        ),
      ]);

      if (authResult.error) {
        setIsLoading(false);
        return { error: authResult.error };
      }

      // Immediately fetch profile so ProtectedRoute has isAdmin before navigating
      const session = authResult.data?.session;
      if (session?.user) {
        profileFetchRef.current = session.user.id;
        const currentAllowedEmails = await loadAllowedAdminEmails();
        const profileData = await fetchProfileSafe(session.user.id);
        const emailAllowed = isAllowedAdminEmail(session.user.email || '', currentAllowedEmails);
        const effectiveIsAdmin = (profileData?.is_admin ?? false) || emailAllowed;

        if (!effectiveIsAdmin) {
          await supabase!.auth.signOut();
          setUser(null);
          setProfile(null);
          setIsLoading(false);
          return { error: new Error('You are not authorized to access the admin dashboard.') };
        }

        const userData: User = {
          id: session.user.id,
          email: session.user.email!,
          is_admin: effectiveIsAdmin,
          full_name: session.user.user_metadata?.full_name || null,
        };
        setUser(userData);
        setProfile(profileData);
      }

      setIsLoading(false);
      return { error: null };
    } catch (err) {
      setIsLoading(false);
      return { error: err as Error };
    }
  };

  // Send password reset email
  const requestPasswordReset = async (email: string) => {
    const normalizedEmail = normalizeEmail(email);

    try {
      const allowedResetEmails = await loadAllowedAdminEmails();

      if (!isAllowedAdminEmail(normalizedEmail, allowedResetEmails)) {
        return { error: new Error('This email is not authorized for admin password reset.') };
      }

      if (!hasAuthClient) {
        return { error: null };
      }

      const redirectTo = `${window.location.origin}/admin/login?mode=reset`;
      const { error } = await supabase!.auth.resetPasswordForEmail(normalizedEmail, {
        redirectTo,
      });
      return { error: error ?? null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  // Update password after recovery link
  const updatePassword = async (newPassword: string) => {
    if (!hasAuthClient) {
      return { error: new Error('Password updates are unavailable in demo mode.') };
    }

    try {
      const { error } = await supabase!.auth.updateUser({
        password: newPassword,
      });
      return { error: error ?? null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  // Sign out
  const signOut = async () => {
    if (hasAuthClient) {
      await supabase!.auth.signOut();
    }
    profileFetchRef.current = null;
    setUser(null);
    setProfile(null);
  };

  const isAdmin = (user?.is_admin || profile?.is_admin) ?? false;

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        isAdmin,
        signIn,
        requestPasswordReset,
        updatePassword,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
