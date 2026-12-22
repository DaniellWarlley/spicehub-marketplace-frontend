import styled from "styled-components"
import apiFetch from "../api/apiFetch"
import { useState } from "react"

const Image = styled.img`
    width: 100%;
    height: 50%;

    border-radius: 5px;
    object-fit: cover;
    border-radius: 4px;
    background-color: #F4EBDD;
`
export default function ProductImg({ productId, hasImage }){
    const [error, setError] = useState(false)
    const imageUrl = `http://localhost:8080/products/${productId}/image`

    console.log({ productId, hasImage, error, imageUrl })

    if (!hasImage || error) {
        return (
            <Image src="/images/canela.png"/>
        )
    }
    return (
        <Image src={imageUrl} onError={() => setError(true)} loading="lazy"/>
    )
}