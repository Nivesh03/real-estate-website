import { useQuery } from '@tanstack/react-query'
import type { ListingFilters } from '@/types/schemas'
import {
  getAgentListings,
  getListingById,
  getListingsGeoJson,
  getSavedListings,
} from '@/services/listing'

export const useListings = (filters: ListingFilters) => {
  return useQuery({
    queryKey: ['listings', filters],
    queryFn: () => getListingsGeoJson({ data: filters }),
  })
}

export const useListing = (id: string) => {
  return useQuery({
    queryKey: ['listing', id],
    queryFn: () => getListingById({ data: id }),
    enabled: !!id,
  })
}

export const useSavedListings = () => {
  return useQuery({
    queryKey: ['saved-listings'],
    queryFn: () => getSavedListings(),
  })
}

export const useAgentListings = () => {
  return useQuery({
    queryKey: ['agent-listings'],
    queryFn: () => getAgentListings(),
  })
}
