import { useMutation, useQuery } from '@tanstack/react-query'
import { createAddressAction, getAddressesByIdAction, getAddressesByUserAction } from '../actions/solar.actions'
import { useAuthStore } from '../context/auth.store'

export const useAddresses = () => {

    const {user} = useAuthStore();

    return useQuery({
      queryKey: ['addresses'],
      queryFn: () => getAddressesByUserAction(user!.id),
    })
}

export const useAddressById = (id: number) => {

    return useQuery({
      queryKey: ['address'],
      queryFn: () => getAddressesByIdAction(id),
    })
}

// export const useCreateAddress = (address: string, kwHour: string, ceilingArea: string) => {

//     const {user} = useAuthStore();

//   return useMutation({
//     mutationFn: () => createAddressAction(address, kwHour, ceilingArea, user!.id),
//     onSuccess: () => {
//       // Invalidamos la cache de addresses para que se refetchee
//       queryClient.invalidateQueries(['addresses']);
//     },
//   });
// }