import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { LoginFormValues, SignupFormValues } from '@/types/schemas'
import { authClient } from '@/lib/auth-client'

export const useSignIn = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: LoginFormValues) => {
      const { data: session, error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      })
      if (error) throw new Error(error.message || 'Authentication failed')
      return session
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['session'] })
    },
  })
}

export const useSignUp = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: SignupFormValues) => {
      const { data: session, error } = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: data.name,
      })
      if (error) throw new Error(error.message || 'Signup failed')
      return session
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['session'] })
    },
  })
}

export const useSignOut = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      const { error } = await authClient.signOut()
      if (error) throw new Error(error.message || 'Sign out failed')
    },
    onSuccess: () => {
      queryClient.setQueryData(['session'], null)
      queryClient.invalidateQueries({ queryKey: ['session'] })
      window.location.href = '/'
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })
}

export const useSession = () => {
  return authClient.useSession()
}
