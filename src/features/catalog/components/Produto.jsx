import styled from "styled-components"
import Button from "../../../shared/components/Button"
import ProductImg from "../../../shared/components/ProductImg"

const ProdutoContainer = styled.div`
    padding: 5px;

    background-color: #FFFAF3;
    border-radius: 5px;

    h4, span {
        color: #733521;
    }
    p {
        color: #AA6B47;
    }
`

export default function Produto({ categoryName, name, productId, hasImage, minPrice }){
    return(
        <ProdutoContainer>
            <ProductImg productId={productId} hasImage={hasImage}/>

            <div>
                <p>{categoryName}</p>
                <h4>{name}</h4>
                <p>A partir de <span>R$ {minPrice}</span></p>
            </div>
            <Button>COMPRAR</Button>
        </ProdutoContainer>
    )
}