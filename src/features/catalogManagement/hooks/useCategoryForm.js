import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { categorySchema } from "../schemas/categorySchema"
import useCategory from "./useCategory"

export default function useCategorySchema(){
    const { register, handleSubmit, formState } = useForm({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            name: ''
        }
    })

    const { mutate } = useCategory()

    const onSubmit = (data) => {
        mutate(data)
    }

    return {
        register,
        handleSubmit,
        onSubmit,
        errors: formState.errors
    }
}