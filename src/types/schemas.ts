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

export const inquirySchema = z.object({
  listingId: z.string(),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export type InquiryFormValues = z.infer<typeof inquirySchema>

export const listingFilterSchema = z.object({
  minLat: z.number().optional(),
  maxLat: z.number().optional(),
  minLng: z.number().optional(),
  maxLng: z.number().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  minBeds: z.number().optional(),
  minBaths: z.number().optional(),
})

export type ListingFilters = z.infer<typeof listingFilterSchema>
