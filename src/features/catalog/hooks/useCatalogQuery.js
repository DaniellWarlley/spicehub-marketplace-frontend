import { useQuery } from "@tanstack/react-query"
import catalogServices from "../services/catalogServices"

export default function useCatalogQuery(){
    return useQuery({
        queryKey: ['categories'],
        queryFn: () => catalogServices.getCategories(),
    })
}