import { useMutation, useQueryClient } from "@tanstack/react-query"
import catalogManagementService from "../service/catalogManagementService"

export default function useCategory(){
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: catalogManagementService.newCategory,
        onSuccess: (newCategory) => queryClient.setQueryData(['categories'], (oldData = []) => {
            return [...oldData, newCategory]
        })
    })
}