import {
  Link,
  createFileRoute,
  redirect,
  useNavigate,
} from '@tanstack/react-router'
import {
  ArrowRight,
  ChevronLeft,
  Github,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from 'sonner'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Please enter a valid luxury email address'),
  password: z.string().min(8, 'Security requires at least 8 characters'),
})

type SignupFormValues = z.infer<typeof signupSchema>

export const Route = createFileRoute('/signup')({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      redirect: (search.redirect as string) || undefined,
    } as { redirect?: string }
  },
  beforeLoad: async () => {
    const { data: session } = await authClient.getSession()
    if (session) {
      throw redirect({ to: '/dashboard' })
    }
  },
  component: SignupPage,
})

function SignupPage() {
  const navigate = useNavigate()
  const { redirect: redirectUrl } = Route.useSearch()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (data: SignupFormValues) => {
    setIsLoading(true)
    const { error } = await authClient.signUp.email(
      {
        email: data.email,
        password: data.password,
        name: data.name,
      },
      {
        onRequest: () => setIsLoading(true),
        onResponse: () => setIsLoading(false),
        onError: (ctx) => {
          toast.error(ctx.error.message || 'Signup failed')
        },
        onSuccess: () => {
          toast.success('Membership approved. Welcome to Gravity.')
          if (redirectUrl && !redirectUrl.includes('/signup')) {
            window.location.href = redirectUrl
          } else {
            navigate({ to: '/dashboard' })
          }
        },
      },
    )
    if (error) {
      setIsLoading(false)
    }
  }

  const handleGithubLogin = async () => {
    await authClient.signIn.social({
      provider: 'github',
      callbackURL:
        redirectUrl && !redirectUrl.includes('/signup')
          ? redirectUrl
          : '/dashboard',
    })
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

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGithubLogin}
                className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 text-white font-bold hover:bg-white/10 transition-all shadow-xl group"
              >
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
                    {...register('name')}
                    type="text"
                    placeholder="Julian Thorne"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-gold/50 transition-all"
                  />
                </div>
                {errors.name && (
                  <p className="text-red-400 text-[10px] font-bold uppercase tracking-wider ml-4">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-black ml-4">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="alexander@gravity.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-gold/50 transition-all"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-[10px] font-bold uppercase tracking-wider ml-4">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-black ml-4">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                  <input
                    {...register('password')}
                    type="password"
                    placeholder="Minimum 8 characters"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-gold/50 transition-all"
                  />
                </div>
                {errors.password && (
                  <p className="text-red-400 text-[10px] font-bold uppercase tracking-wider ml-4">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="premium-button w-full flex items-center justify-center gap-2 group py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin text-charcoal" />
              ) : (
                <>
                  <span className="font-black">Create My Account</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>

            <p className="text-center text-white/40 text-sm font-bold">
              Already a member?{' '}
              <Link
                to="/login"
                search={{ redirect: redirectUrl }}
                className="text-gold hover:underline"
              >
                Sign in instead
              </Link>
            </p>
          </form>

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
