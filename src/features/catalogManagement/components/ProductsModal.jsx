import { useEffect, useRef, useState } from 'react'
import { styled } from 'styled-components'
import Button from '../../../shared/components/Button'
import Input from '../../../shared/components/Input'
import useProduct from '../hooks/useProduct'
import Select from '../../../shared/components/Select'
import { FaCloudDownloadAlt } from "react-icons/fa"
import Loading from '../../../shared/components/Loading.jsx'

const ButtonContainer = styled.div`
    width: 30%;
`
const Overlay = styled.div`
    position: fixed;
    inset: 0;

    min-height: 100vh;
    width: 100vw;

    background-color: rgba(0, 0, 0, 0.65);
    backdrop-filter: blur(3px);

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 20px;

    z-index: 9999;
`
const Form = styled.form`
    position: relative;

    padding: 10px;

    width: 450px;

    display: flex;
    flex-direction: column;
    background-color: #FFFAF3;
    border-radius: 5px;

    label{
        color: #733521;
    }
    textarea{
        resize: none;

        background-color: #FFFAF3;
        border: 2px solid #F4EBDD;
        border-radius: 2px;
        color: #AA6B47;
    }
`
const ButtonsContainer = styled.div`
    margin-top: 5%;

    display: flex;
    justify-content: flex-end;

    gap: 5px;
`
const Text = styled.div`
    margin-bottom: 5%;

    h1 {
        color: #733521;
    }
    p {
        color: #AA6B47;
    }
`
export const ImageInput = styled.input`
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    overflow: hidden;
`
export const ImageLabel = styled.label`
    margin-top: 10px;

    width: 100%;
    min-height: 150px;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;

    border-radius: 8px;
    cursor: pointer;
    background-color: ${({ $isDragging }) =>
        $isDragging ? "#ead8c5" : "#faf1e6"};
    border: 2px dashed ${({ $isDragging }) =>
        $isDragging ? "#783e1c" : "#c2a88e"};

    transition: background-color 0.2s, border-color 0.2s;

    &:hover {
        background-color: #f0e4d6;
    }

    &:focus-within {
        outline: 2px solid #783e1c;
    }
`
const ImagePreview = styled.img`
    width: 100%;
    height: 150px;
    object-fit: contain;
    border-radius: 5px;
`
const ProductFields = styled.fieldset`
    display: flex;
    flex-direction: column;

    padding: 0;
    margin: 0;
    border: none;
    min-width: 0;

    &:disabled {
        opacity: 0.6;
    }
`

export default function ProductsModal() {
    const {
        register,
        handleSubmit,
        onSubmit,
        errors,
        setValue,
        image,
        isPending,
        productCreated,
        resetForm,
        isOpen,
        handleOpen
    } = useProduct()
    const imageInputRef = useRef(null)
    const [preview, setPreview] = useState(null)
    const [isDragging, setIsDragging] = useState(false)

    const handleImageChange = (event) => {
        const file = event.target.files?.[0]

        selectImage(file)
    }
    const handleDragOver = (event) => {
        event.preventDefault()
    }
    const handleDrop = (event) => {
        event.preventDefault()
        setIsDragging(false)

        const file = event.dataTransfer.files?.[0]

        selectImage(file)
    }
    const handleDragEnter = (event) => {
        event.preventDefault()

        setIsDragging(true)
    }
    const handleDragLeave = (event) => {
        if (event.currentTarget.contains(event.relatedTarget)) {
            return
        }

        setIsDragging(false)
    }
    const selectImage = (file) => {
        if (!file || isPending) return

        setValue('image', file, {
            shouldValidate: true,
            shouldDirty: true
        })
    }
    const handleRemoveImage = () => {
        setValue('image', null, {
            shouldValidate: true,
            shouldDirty: true
        })

        if (imageInputRef.current) {
            imageInputRef.current.value = ''
        }
    }
    const handleCloseModal = () => {
        if (isPending) return

        resetForm()
        setIsDragging(false)
        handleOpen()
    }
    useEffect(() => {
        if (!image) {
            setPreview(null)
            return
        }

        const url = URL.createObjectURL(image)

        setPreview(url)

        return () => {
            URL.revokeObjectURL(url)
        }
    }, [image])

    return (
        <>
            <ButtonContainer>
                <Button onClick={handleOpen} type="button">+ NOVO PRODUTO</Button>
            </ButtonContainer>

            {isOpen && (
                <Overlay>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        {isPending && (
                            <Loading/>
                        )}
                        <Text>
                            <h1>Criar Produto</h1>
                            <p>Cadastre um novo produto ao catáalogo da loja.</p>
                        </Text>
                        <ProductFields disabled={isPending || productCreated}>
                            <Input type="text" placeholder="Ex: Pimenta do Reino em grãos" register={register} name="name" label='Nome do produto' errors={errors.name?.message} />
                            <Select register={register} errors={errors.categoryId?.message} />
                            <label>Descrição</label>
                            <textarea {...register('description')} />
                            {errors.description && (
                                <p>{errors.description.message}</p>
                            )}
                        </ProductFields>
                        <ImageLabel htmlFor="productImage" onDragOver={handleDragOver} onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDrop={handleDrop} $isDragging={isDragging}>
                            <ImageInput
                                id="productImage"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                ref={imageInputRef}
                                onChange={handleImageChange}
                                disabled={isPending}
                            />
                            {preview ? (
                                <ImagePreview src={preview} alt="Prévia do produto" />
                            ) : (
                                <FaCloudDownloadAlt size={32} color="#733521" />
                            )}
                            <strong>{image ? image.name : "Selecione uma imagem"}</strong>
                            <span>ou arraste e solte aqui</span>
                            <small>PNG, JPEG ou WEBP</small>
                        </ImageLabel>
                        {errors.image && <span>{errors.image.message}</span>}
                        {image && (
                            <button type="button" onClick={handleRemoveImage} disabled={isPending}>
                                Remover imagem
                            </button>
                        )}
                        <ButtonsContainer>
                            <Button variant={true} onClick={handleCloseModal} type="button" disabled={isPending}>Cancelar</Button>
                            <Button type="submit" disabled={isPending}>Criar Produto</Button>
                        </ButtonsContainer>
                    </Form>
                </Overlay>
            )}
        </>
    )
}