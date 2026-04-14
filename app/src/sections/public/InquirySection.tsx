import { useState } from 'react';
import { Send,Activity, User, Mail, Phone, MessageSquare, CheckCircle, Loader2, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';
import { isValidGmailAddress, isValidIndianMobile, normalizeIndianMobile } from '../../lib/validation';

export default function InquirySection() {
  const { createInquiry } = useData();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedPhone = normalizeIndianMobile(formData.phone);

    if (!formData.name.trim()) { toast.error('Please enter your name'); return; }
    if (!isValidGmailAddress(formData.email)) { toast.error('Please enter a valid Gmail address'); return; }
    if (!isValidIndianMobile(formData.phone) || !normalizedPhone) { toast.error('Please enter a valid Indian mobile number'); return; }
    if (!formData.message.trim()) { toast.error('Please enter your message'); return; }

    setIsSubmitting(true);
    try {
      const result = await createInquiry({
        name: formData.name,
        email: formData.email.trim().toLowerCase(),
        phone: normalizedPhone,
        message: formData.message,
        project_id: null,
      });

      if (result) {
        setIsSubmitted(true);
        toast.success('Inquiry submitted successfully!');
      } else {
        toast.error('Failed to submit inquiry.');
      }
    } catch {
      toast.error('An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Modern Dark Input Classes
  const inputClasses = "bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-emerald-500/50 focus:ring-emerald-500/10 transition-all rounded-2xl py-6 backdrop-blur-md";

  if (isSubmitted) {
    return (
      <section className="py-24 bg-[#020617] relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/[0.02] pointer-events-none" />
        <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
          <div className="bg-white/[0.03] rounded-[3rem] p-12 border border-white/5 backdrop-blur-xl shadow-2xl">
            <div className="w-24 h-24 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-emerald-400" />
            </div>
            <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">Transmission Successful</h2>
            <p className="text-slate-400 font-medium mb-10 text-lg">
              Your inquiry is being processed by our engineering team. We will reach out within 24 hours.
            </p>
            <Button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ name: '', email: '', phone: '', message: '' });
              }}
              className="bg-emerald-500 text-[#020617] hover:bg-emerald-400 rounded-2xl px-10 py-7 font-black uppercase tracking-widest transition-all hover:-translate-y-1"
            >
              Start New Inquiry
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-24 bg-[#062c24] overflow-hidden selection:bg-emerald-500/30">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-emerald-500/[0.03] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Tech Info */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Consultation Phase</span>
            </div>
            
            <h2 className="text-5xl lg:text-6xl font-black text-white mb-8 tracking-tighter leading-[1.1]">
              Initialize Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Solar Transition
              </span>
            </h2>
            
            <p className="text-lg text-slate-200 font-medium mb-12 leading-relaxed max-w-md">
              Secure a high-performance energy audit. Our engineers develop custom infrastructure tailored to your site's specific metrics.
            </p>

            <div className="grid gap-6">
              {[
                { 
    title: 'Technical Site Audit', 
    desc: 'Precision mapping of solar potential.',
    icon: ShieldCheck 
  },
  { 
    title: 'Custom Engineering', 
    desc: 'Architecture designed for max yield.',
    icon: Zap 
  },
  { 
    title: 'Deployment Support', 
    desc: 'End-to-end infrastructure management.',
    icon: Activity 
  },
  { 
    title: 'Government Subsidies', 
    desc: 'Assistance with all applicable incentives.',
    icon: CheckCircle 
  }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-emerald-500/40 transition-colors">
                    <ShieldCheck className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 text-lg mb-0.5">{item.title}</h3>
                    <p className="text-slate-300 text-sm font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Glassmorphism Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0f172a]/40 p-8 sm:p-12 rounded-[3rem] border border-white/5 backdrop-blur-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[60px] rounded-full" />
              
              <h3 className="text-2xl font-black text-white mb-10 tracking-tight flex items-center gap-3">
               
                Send Us a Message

              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                    <User className="w-3 h-3 text-emerald-500" /> Full Name
                  </Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" className={inputClasses} />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      <Mail className="w-3 h-3 text-emerald-500" /> Gmail Address
                    </Label>
                    <Input id="email" name="email" value={formData.email} onChange={handleChange} placeholder="name@gmail.com" className={inputClasses} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      <Phone className="w-3 h-3 text-emerald-500" /> Contact Number
                    </Label>
                    <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91" className={inputClasses} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                    <MessageSquare className="w-3 h-3 text-emerald-500" /> Project Scope
                  </Label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Describe your energy requirements..." rows={4} className={`${inputClasses} resize-none h-32`} />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-500 text-[#020617] hover:bg-emerald-400 rounded-2xl py-8 font-black uppercase tracking-[0.2em] shadow-xl shadow-emerald-500/10 transition-all hover:-translate-y-1 border-0"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-3"><Send className="w-4 h-4" /> Dispatch Request</span>
                  )}
                </Button>

                <p className="text-[10px] font-bold text-slate-500 text-center uppercase tracking-widest">
                  Encrypted & Secure Data Transmission
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}