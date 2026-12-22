import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import productSchema from "../schemas/productSchema"
import useProductsMutation from "./useProductsMutation"
import { useState } from "react"

export default function useProduct() {
    const [ isOpen, setIsOpen ] = useState(false)

    const {
        mutate,
        isPending,
        productCreated,
        resetMutation
    } = useProductsMutation()

    const {
        register,
        handleSubmit,
        formState,
        setValue,
        watch,
        reset,
        setError,
        clearErrors
    } = useForm({
        defaultValues: {
            name: '',
            categoryId: '',
            description: '',
            image: null
        },
        resolver: zodResolver(productSchema)
    })

    const image = watch('image')

    const onSubmit = (data) => {
        if (isPending) return

        clearErrors()

        mutate(data, {
            onSuccess: () => {
                handleClose()
            },

            onError: (error) => {
                if (error.stage === 'upload') {
                    setError('image', {
                        type: 'server',
                        message: 'Produto cadastrado, mas houve um erro ao enviar a imagem.'
                    })

                    return
                }

                setError('root', {
                    type: 'server',
                    message: 'Não foi possível cadastrar o produto.'
                })
            }
        })
    }

    const resetForm = () => {
        reset()
        resetMutation()
    }

    const handleOpen = () => {
        setIsOpen(current => !current)
    }
    const handleClose = () => {
        setIsOpen(current => !current)
        reset()
    }

    return {
        register,
        handleSubmit,
        errors: formState.errors,
        onSubmit,
        setValue,
        image,
        isPending,
        productCreated,
        resetForm,
        isOpen,
        handleOpen
    }
}