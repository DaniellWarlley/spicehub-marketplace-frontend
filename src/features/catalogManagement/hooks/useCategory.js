import { useMutation, useQueryClient } from "@tanstack/react-query"
import catalogManegementService from "../service/catalogManegementService"

export default function useCategory(){
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: catalogManegementService.newCategory,
        onSuccess: (newCategory) => queryClient.setQueryData(['categories'], (oldData = []) => {
            return [...oldData, newCategory]
        })
    })
}