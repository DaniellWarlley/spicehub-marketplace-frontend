import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import catalogManagementService from "../service/catalogManagementService"

export default function useProductsMutation() {
    const queryClient = useQueryClient()

    const [createdProductId, setCreatedProductId] = useState(null)

    const mutation = useMutation({
        mutationFn: async (data) => {
            let productId = createdProductId

            if(productId == null){
                const product = await catalogManagementService.newProduct(data)

                productId = product.id
                setCreatedProductId(product.id)
            }

            if (data.image) {
                try {
                    await catalogManagementService.uploadProductImage(
                        productId,
                        data.image
                    )
                } catch (error) {
                    const uploadError = new Error(
                        'Erro ao enviar imagem',
                        { cause: error }
                    )

                    uploadError.stage = 'upload'

                    throw uploadError
                }
            }

            return productId
        },

        retry: false,

        onSuccess: () => {
            setCreatedProductId(null)
        },

        onSettled: () => {
            return queryClient.invalidateQueries({
                queryKey: ['products']
            })
        }
    })

    const resetMutation = () => {
        setCreatedProductId(null)
        mutation.reset()
    }

    return {
        mutate: mutation.mutate,
        isPending: mutation.isPending,
        isError: mutation.isError,
        error: mutation.error,
        productCreated: createdProductId !== null,
        resetMutation
    }
}