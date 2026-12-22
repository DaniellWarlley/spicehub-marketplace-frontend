import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { categorySchema } from "../schemas/categorySchema"
import useCategory from "./useCategory"
import { useState } from "react"

export default function useCategorySchema(){
    const [ isOpen, setIsOpen ] = useState(false)

    const { register, handleSubmit, formState, reset, setError } = useForm({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            name: ''
        }
    })

    const { mutate, isPending } = useCategory()

    const onSubmit = async (data) => {
        mutate(data, {
            onSuccess: () => {
                handleClose()
            },

            onError: (error) => {
                if(error.state == 409) {
                    setError('name', {
                        type: 'server',
                        message: 'Já existe um produto com esse nome.'
                    })
                }
            }
        })
    }

    const handleOpen = () => {
        setIsOpen(true)
    }
    const handleClose = () => {
        setIsOpen(false)
        reset()
    }

    return {
        register,
        handleSubmit,
        onSubmit,
        errors: formState.errors,
        isPending,
        isOpen,
        handleOpen,
        handleClose
    }
}