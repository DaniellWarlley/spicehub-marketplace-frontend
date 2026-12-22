import { useQuery } from "@tanstack/react-query";
import catalogServices from "../services/catalogServices";

export default function useProductQuery(page = 0, size = 20){
    return useQuery({
        queryKey: ['products', page, size],
        queryFn: () => catalogServices.getProducts(page, size),
    })
}