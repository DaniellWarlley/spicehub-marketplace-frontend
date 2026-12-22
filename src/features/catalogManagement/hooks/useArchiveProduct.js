import { useMutation, useQueryClient } from "@tanstack/react-query"
import catalogManagementService from "../service/catalogManagementService.js"

export default function useArchiveProduct() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (productId) =>
            catalogManagementService.archiveProduct(productId),

        onMutate: async (productId) => {
            await queryClient.cancelQueries({
                queryKey: ['products']
            })

            const previous = queryClient.getQueriesData({
                queryKey: ['products']
            })

            queryClient.setQueriesData(
                { queryKey: ['products'] },
                (oldData) => {
                    if (!oldData?.content) return oldData

                    return {
                        ...oldData,
                        content: oldData.content.filter(
                            product => product.id !== productId
                        )
                    }
                }
            )

            return { previous }
        },

        onError: (error, productId, context) => {
            context?.previous.forEach(([queryKey, queryData]) => {
                queryClient.setQueryData(queryKey, queryData)
            })
        },

        onSettled: () => {
            return queryClient.invalidateQueries({
                queryKey: ['products']
            })
        }
    })
}