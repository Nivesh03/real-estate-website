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
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from 'sonner'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'

const loginSchema = z.object({
  email: z.email('Please enter a valid luxury email address'),
  password: z.string().min(8, 'Security requires at least 8 characters'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export const Route = createFileRoute('/login')({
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
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()
  const { redirect: redirectUrl } = Route.useSearch()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true)
    const { error } = await authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
      },
      {
        onRequest: () => setIsLoading(true),
        onResponse: () => setIsLoading(false),
        onError: (ctx) => {
          toast.error(ctx.error.message || 'Authentication failed')
        },
        onSuccess: () => {
          toast.success('Welcome back to Gravity')
          if (redirectUrl && !redirectUrl.includes('/login')) {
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
        redirectUrl && !redirectUrl.includes('/login')
          ? redirectUrl
          : '/dashboard',
    })
  }

  return (
    <div className="min-h-screen bg-charcoal flex">
      {/* Left Column - Cinematic Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Luxury Interior"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/20 to-transparent" />
        <div className="absolute bottom-20 left-20 z-10 space-y-4 max-w-md">
          <div className="w-12 h-1 bg-gold rounded-full" />
          <h2 className="text-5xl font-display font-black text-white leading-tight">
            Welcome Back to <br />{' '}
            <span className="text-gold text-gradient">The Collection</span>
          </h2>
          <p className="text-white/60 font-bold leading-relaxed">
            Access your saved residences and connect with your portfolio
            advisors.
          </p>
        </div>
      </div>

      {/* Right Column - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 relative">
        {/* Mobile Background Overlay */}
        <div className="lg:hidden absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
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
              Sign In
            </h1>
            <p className="text-white/40 text-sm font-bold uppercase tracking-[0.2em]">
              Enter your credentials to continue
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
                <span>Continue with GitHub</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center py-4">
              <div className="absolute inset-x-0 h-px bg-white/5" />
              <span className="relative bg-charcoal px-4 text-white/20 text-[10px] font-black uppercase tracking-widest">
                Or with email
              </span>
            </div>

            <div className="space-y-4">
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
                <div className="flex justify-between items-center px-4">
                  <label className="text-white/40 text-[10px] uppercase tracking-widest font-black">
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-gold text-[10px] font-black uppercase hover:underline"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                  <input
                    {...register('password')}
                    type="password"
                    placeholder="••••••••"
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
                  <span className="font-black">Sign In to Gravity</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>

            <p className="text-center text-white/40 text-sm font-bold">
              Don't have an account?{' '}
              <Link
                to="/signup"
                search={{ redirect: redirectUrl }}
                className="text-gold hover:underline"
              >
                Apply for membership
              </Link>
            </p>
          </form>

          {/* Security Footer */}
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
