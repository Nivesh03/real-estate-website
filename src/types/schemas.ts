import * as z from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid luxury email address'),
  password: z.string().min(8, 'Security requires at least 8 characters'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid luxury email address'),
  password: z.string().min(8, 'Security requires at least 8 characters'),
})

export type SignupFormValues = z.infer<typeof signupSchema>
