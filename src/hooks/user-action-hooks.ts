import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { InquiryFormValues } from '@/types/schemas'
import { submitInquiry, toggleFavorite } from '@/services/user-actions'

export const useToggleFavorite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (listingId: string) => toggleFavorite({ data: listingId }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
      toast.success(
        data.favorited ? 'Added to Portfolio' : 'Removed from Portfolio',
      )
    },
    onError: (error) => {
      toast.error(error.message || 'Action failed')
    },
  })
}

export const useSubmitInquiry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: InquiryFormValues) => submitInquiry({ data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
      toast.success('Inquiry Sent', {
        description: 'An advisor will contact you within 24 hours.',
      })
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to send inquiry')
    },
  })
}
