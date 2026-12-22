import { useMutation, useQueryClient } from "@tanstack/react-query"
import catalogManagementService from "../service/catalogManagementService"

//futuramente atuallizar a função para alterar o status

export default function useDeactivateCategory(){
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (categoryId) => catalogManagementService.deactivateCategory(categoryId),
        onMutate: async (categoryId) => {
            await queryClient.cancelQueries({
                queryKey: ['categories']
            })

            const previous = queryClient.getQueryData(['categories'])

            queryClient.setQueryData(['categories'], (oldData) => {
                if (!oldData) return oldData

                return oldData.map((category) => {
                    if(category.id == categoryId) {
                        return { ...category, active: false }
                    }

                    return category
                })
            })

            return { previous }
        },
        onError: (err, _, context) => {
            queryClient.setQueryData(['categories'], context?.previous)
        },
        onSettled: () => {
            return Promise.all([
                queryClient.invalidateQueries({queryKey: ['categories']}),
                queryClient.invalidateQueries({queryKey: ['products']})
            ])
        }
    })
}