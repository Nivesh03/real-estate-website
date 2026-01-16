import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  ChevronLeft,
  Github,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/signup')({
  component: SignupPage,
})

function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  
  const handleSignUp = () => {
    console.log(name, email, password)
  }

  return (
    <div className="min-h-screen bg-charcoal flex">
      {/* Left Column - Cinematic Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Luxury Exterior"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/20 to-transparent" />
        <div className="absolute bottom-20 left-20 z-10 space-y-4 max-w-md">
          <div className="w-12 h-1 bg-gold rounded-full" />
          <h2 className="text-5xl font-display font-black text-white leading-tight">
            Begin Your <br />{' '}
            <span className="text-gold text-gradient">Legacy</span>
          </h2>
          <p className="text-white/60 font-bold leading-relaxed">
            Join Philadelphia's most exclusive real estate network and gain
            early access to off-market residences.
          </p>
        </div>
      </div>

      {/* Right Column - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 relative">
        <div className="lg:hidden absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
            className="w-full h-full object-cover opacity-20"
            alt="bg"
          />
          <div className="absolute inset-0 bg-charcoal" />
        </div>

        <div className="w-full max-w-md space-y-10 relative z-10">
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/40 hover:text-gold transition-colors text-xs font-black uppercase tracking-widest group"
            >
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>
            <h1 className="text-4xl font-display font-black text-white">
              Join Gravity
            </h1>
            <p className="text-white/40 text-sm font-bold uppercase tracking-[0.2em]">
              Create your membership account
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 text-white font-bold hover:bg-white/10 transition-all shadow-xl group">
                <Github className="w-5 h-5 text-gold transition-transform group-hover:scale-110" />
                <span>Sign up with GitHub</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center py-4">
              <div className="absolute inset-x-0 h-px bg-white/5" />
              <span className="relative bg-charcoal px-4 text-white/20 text-[10px] font-black uppercase tracking-widest">
                Or create account
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-black ml-4">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Julian Thorne"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-gold/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-black ml-4">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alexander@gravity.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-gold/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-black ml-4">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-gold/50 transition-all"
                  />
                </div>
              </div>
            </div>

            <button onClick={handleSignUp} className="premium-button w-full flex items-center justify-center gap-2 group py-4">
              <span className="font-black">Create My Account</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <p className="text-center text-white/40 text-sm font-bold">
              Already a member?{' '}
              <Link to="/login" className="text-gold hover:underline">
                Sign in instead
              </Link>
            </p>
          </div>

          <div className="pt-8 flex items-center justify-center gap-4 opacity-30">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">
                Secure Auth
              </span>
            </div>
            <div className="w-px h-3 bg-white" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">
              Better-Auth Protected
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
