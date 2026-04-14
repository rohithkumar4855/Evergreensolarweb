import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, Loader2, ArrowLeft, ShieldAlert } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, requestPasswordReset, updatePassword, user, isAdmin, isLoading: authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isRecoveryMode =
    location.hash.includes('type=recovery') ||
    new URLSearchParams(location.search).get('mode') === 'reset';

  // Redirect only after role is confirmed as admin
  useEffect(() => {
    if (!isRecoveryMode && !authLoading && user && isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [authLoading, user, isAdmin, navigate, isRecoveryMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error('Please enter both email and password');
      return;
    }

    setIsSubmitting(true);

    const { error } = await signIn(email, password);

    if (error) {
      toast.error(error.message || 'Invalid credentials. Please check your email and password.');
      setIsSubmitting(false);
      return;
    }

    toast.success('Login successful!');
    setIsSubmitting(false);
    navigate('/admin', { replace: true });
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      toast.error('Enter your admin email first to receive a reset link.');
      return;
    }

    setIsSubmitting(true);
    const { error } = await requestPasswordReset(email.trim());

    if (error) {
      toast.error(error.message || 'Unable to send reset email. Please try again.');
      setIsSubmitting(false);
      return;
    }

    toast.success('Password reset link sent. Check your email inbox.');
    setIsSubmitting(false);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword.trim() || !confirmPassword.trim()) {
      toast.error('Please fill both password fields.');
      return;
    }

    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    const { error } = await updatePassword(newPassword);

    if (error) {
      toast.error(error.message || 'Unable to update password.');
      setIsSubmitting(false);
      return;
    }

    toast.success('Password updated successfully. Please sign in with your new password.');
    setIsSubmitting(false);
    setNewPassword('');
    setConfirmPassword('');
    navigate('/admin/login', { replace: true });
  };

  // Fixed: Added the missing styling string so the inputs render properly
  const premiumInputClasses = "w-full pl-12 py-4 bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-2xl font-medium transition-all outline-none";

  return (
    <div className="min-h-screen bg-[#021a16] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-lime-500/10 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
      
      {/* Fixed: Removed the stray empty div that was here */}
      <div className="relative w-full max-w-md z-10">
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="absolute -top-12 left-0 flex items-center gap-2 text-emerald-100/60 hover:text-emerald-300 font-semibold transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Website
        </button>

        {/* Floating White Card */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-2xl shadow-emerald-900/50 border border-white/20 relative overflow-hidden">
          
          {/* Subtle accent line at the top of the card */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-400 to-lime-400" />

          {/* Header & Logo */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-5 shadow-lg border border-slate-100 p-1 bg-white">
              <img 
                src="/solar_logo.jpeg" 
                alt="Ever Green Solar Systems" 
                className="w-full h-full object-cover rounded-xl" 
              />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Admin Portal</h1>
            <p className="text-slate-500 font-medium mt-2">Ever Green Solar Systems</p>
          </div>

          {/* Conditionally Rendered Forms */}
          {isRecoveryMode ? (
            <form onSubmit={handleUpdatePassword} className="space-y-6">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/80 text-emerald-700 px-5 py-4 text-sm font-semibold shadow-inner">
                You are resetting your password. Enter your new password below.
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <Label htmlFor="newPassword" className="text-sm font-bold text-slate-700 ml-1">
                  New Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10 pointer-events-none" />
                  <Input
                    id="newPassword"
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="Enter your new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={`${premiumInputClasses} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-500 transition-colors p-1 z-10"
                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                  >
                    {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword" className="text-sm font-bold text-slate-700 ml-1">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10 pointer-events-none" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter your new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`${premiumInputClasses} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-500 transition-colors p-1 z-10"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-500 to-lime-500 hover:from-emerald-600 hover:to-lime-600 text-white font-extrabold py-4 rounded-2xl shadow-lg shadow-emerald-500/30 transition-transform active:scale-[0.98] border-0 mt-8 h-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Updating password...
                  </>
                ) : (
                  'Update Password'
                )}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10 pointer-events-none" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@solarsystems.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`${premiumInputClasses} pr-4`}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-sm font-bold text-slate-700 ml-1">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10 pointer-events-none" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${premiumInputClasses} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-500 transition-colors p-1 z-10"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {/* Forgot Password Link */}
                <div className="pt-2 text-right">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={isSubmitting}
                    className="text-sm font-bold text-emerald-600 hover:text-emerald-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-500 to-lime-500 hover:from-emerald-600 hover:to-lime-600 text-white font-extrabold py-4 rounded-2xl shadow-lg shadow-emerald-500/30 transition-transform active:scale-[0.98] border-0 mt-4 h-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In to Dashboard'
                )}
              </Button>
            </form>
          )}

        </div>

        {/* Footer with Security Links */}
        <div className="mt-8 text-center space-y-3">
          <p className="flex items-center justify-center gap-2 text-emerald-100/50 text-sm font-medium">
            <ShieldAlert className="w-4 h-4" />
            Secure access restricted to authorized personnel.
          </p>
        </div>

      </div>
    </div>
  );
}