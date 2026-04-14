import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderOpen,
  Users,
  Star,
  Mail,
  Settings,
  LogOut,
  Upload,
  Loader2,
  Trash2,
  Image as ImageIcon,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../../components/ui/alert-dialog';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { useAuth } from '../../contexts/AuthContext';
import { deleteImage, getPathFromUrl, uploadImage, supabase } from '../../lib/supabase';
import { toast } from 'sonner';

const sidebarLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projects', icon: FolderOpen },
  { href: '/admin/partners', label: 'Partners', icon: Users },
  { href: '/admin/reviews', label: 'Reviews', icon: Star },
  { href: '/admin/inquiries', label: 'Inquiries', icon: Mail },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminPartnersPage() {
  const { user, signOut, isAdmin } = useAuth();
  const location = useLocation();

  const [file, setFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingPartners, setIsLoadingPartners] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [partnerToDelete, setPartnerToDelete] = useState<{ id: string; image_url: string } | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [partners, setPartners] = useState<Array<{ id: string; image_url: string; created_at: string }>>([]);

  const fetchPartners = async () => {
    if (!supabase) return;

    setIsLoadingPartners(true);
    try {
      const { data, error } = await supabase
        .from('partners')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPartners((data as Array<{ id: string; image_url: string; created_at: string }>) || []);
    } catch (error) {
      console.error('Error fetching partners:', error);
      toast.error('Failed to load partner images');
    } finally {
      setIsLoadingPartners(false);
    }
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      toast.error('Please select an image file');
      return;
    }

    if (!supabase) {
      toast.error('Supabase is not configured. Please set your environment variables.');
      return;
    }

    setIsSaving(true);

    try {
      const extension = file.name.split('.').pop() || 'jpg';
      const path = `partners/${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;

      const imageUrl = await uploadImage(file, path);

      if (!imageUrl) {
        throw new Error('Image upload failed');
      }

      const { error } = await (supabase.from('partners') as any).insert({
        image_url: imageUrl,
      });

      if (error) {
        throw error;
      }

      toast.success('Partner image added successfully');
      setFile(null);
      setFileInputKey((prev) => prev + 1);
      await fetchPartners();
    } catch (error) {
      console.error('Error creating partner:', error);
      toast.error('Failed to save partner image');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePartner = async (partnerId: string, imageUrl: string) => {
    if (!supabase) {
      toast.error('Supabase is not configured. Please set your environment variables.');
      return;
    }

    setDeletingId(partnerId);
    try {
      const { error } = await supabase.from('partners').delete().eq('id', partnerId);
      if (error) throw error;

      // Best-effort cleanup from storage if URL belongs to the project-images bucket.
      const imagePath = getPathFromUrl(imageUrl);
      if (imagePath) {
        await deleteImage(imagePath);
      }

      toast.success('Partner image deleted successfully');
      setPartnerToDelete(null);
      await fetchPartners();
    } catch (error) {
      console.error('Error deleting partner image:', error);
      toast.error('Failed to delete partner image');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50 via-emerald-50/50 to-white text-slate-800 font-sans selection:bg-lime-200">
      <div className="flex">
        <aside className="w-64 min-h-screen bg-white/80 backdrop-blur-xl border-r border-lime-100/50 fixed left-0 top-0 z-50 hidden lg:flex flex-col shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)]">
          <div className="p-6 border-b border-lime-100/50">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-lime-200 shadow-sm bg-white p-0.5 shrink-0">
                <img src="/solar_logo.jpeg" alt="Ever Green Solar Systems" className="w-full h-full object-contain" />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-slate-800 text-lg tracking-tight block">Ever Green Solar Systems</span>
                <span className="block text-xs font-bold text-emerald-500 uppercase tracking-wider mt-1">Admin Dashboard</span>
              </div>
            </Link>
          </div>

          <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-semibold ${
                    isActive
                      ? 'bg-gradient-to-r from-lime-100 to-emerald-50 text-emerald-700 shadow-sm'
                      : 'text-slate-500 hover:text-emerald-600 hover:bg-emerald-50/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-lime-100/50 bg-white/50">
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-lime-100 border border-emerald-200 flex items-center justify-center text-emerald-700 font-bold uppercase">
                {user?.email?.charAt(0) || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate">{user?.email}</p>
                <p className="text-xs font-medium text-slate-500">{isAdmin ? 'Administrator' : 'User'}</p>
              </div>
            </div>
            <button
              onClick={signOut}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors font-semibold"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </aside>

        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-lime-100 z-50 pb-safe shadow-[0_-4px_24px_-12px_rgba(0,0,0,0.1)]">
          <nav className="flex justify-around p-2">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                    isActive ? 'text-emerald-600' : 'text-slate-400 hover:text-emerald-500'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-bold">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <main className="flex-1 lg:ml-64 pb-20 lg:pb-0">
          <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-lime-100/50 px-6 py-4 shadow-sm">
            <div className="lg:hidden mb-3">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-lime-200 shadow-sm bg-white p-0.5 shrink-0">
                  <img src="/solar_logo.jpeg" alt="Ever Green Solar Systems" className="w-full h-full object-contain" />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-extrabold text-slate-800 leading-tight">Ever Green Solar Systems</p>
                  <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider mt-1">Admin Dashboard</p>
                </div>
              </Link>
            </div>
            <h1 className="text-xl font-extrabold text-slate-800">Partners</h1>
          </header>

          <div className="p-6 max-w-6xl mx-auto space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-lime-100 shadow-sm">
              <h2 className="text-xl font-bold text-slate-800 mb-2">Add Partner Image</h2>
              <p className="text-slate-500 font-medium mb-6">Upload an image to save its URL in your partners table.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="partner-image" className="text-slate-700 font-bold">Partner Image</Label>
                  <Input
                    key={fileInputKey}
                    id="partner-image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="bg-slate-50 border-slate-200 text-slate-800 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-100 file:text-emerald-700 file:px-3 file:py-1.5"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSaving}
                  className="bg-gradient-to-r from-emerald-500 to-lime-500 text-white hover:from-emerald-600 hover:to-lime-600 font-bold shadow-md shadow-emerald-500/20 border-0"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload & Save
                    </>
                  )}
                </Button>
              </form>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-lime-100 shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Uploaded Partner Images</h2>
                  <p className="text-slate-500 font-medium text-sm">Manage existing partner logos and remove outdated images.</p>
                </div>
                <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                  {partners.length} Total
                </span>
              </div>

              {isLoadingPartners ? (
                <div className="py-16 text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-emerald-500 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">Loading partner images...</p>
                </div>
              ) : partners.length === 0 ? (
                <div className="py-16 text-center rounded-2xl border border-dashed border-lime-200 bg-lime-50/40">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                    <ImageIcon className="w-7 h-7" />
                  </div>
                  <p className="text-slate-600 font-semibold">No partner images uploaded yet.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {partners.map((partner) => (
                    <div
                      key={partner.id}
                      className="rounded-2xl border border-lime-100 bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className="h-32 bg-slate-50">
                        <img
                          src={partner.image_url}
                          alt="Partner logo"
                          className="w-full h-full object-contain p-3"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-3 border-t border-lime-100">
                        <p className="text-xs text-slate-500 font-semibold mb-3">
                          Added {new Date(partner.created_at).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setPartnerToDelete({ id: partner.id, image_url: partner.image_url })}
                          disabled={deletingId === partner.id}
                          className="w-full bg-white hover:bg-white border-red-200 hover:border-red-200 text-red-600 hover:text-red-600 dark:bg-white dark:hover:bg-white dark:text-red-600 dark:hover:text-red-600 font-bold"
                        >
                          {deletingId === partner.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <AlertDialog
        open={!!partnerToDelete}
        onOpenChange={(open) => {
          if (!open && !deletingId) {
            setPartnerToDelete(null);
          }
        }}
      >
        <AlertDialogContent className="rounded-3xl border border-lime-200 bg-white/95 backdrop-blur-xl shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-slate-900 font-extrabold text-2xl">Delete Partner Image</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-600 text-base leading-relaxed">
              This action cannot be undone. Are you sure you want to delete this partner image?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-3">
            <AlertDialogCancel
              disabled={!!deletingId}
              className="rounded-xl border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-800"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={!partnerToDelete || !!deletingId}
              onClick={() => {
                if (partnerToDelete) {
                  handleDeletePartner(partnerToDelete.id, partnerToDelete.image_url);
                }
              }}
              className="rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 focus-visible:ring-red-300 shadow-md"
            >
              {deletingId ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Image'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
