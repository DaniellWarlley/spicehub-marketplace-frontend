import styled from "styled-components"
import Button from "../../../shared/components/Button"

const Img = styled.img`
    width: 100%;

    border-radius: 5px;
`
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

export default function Produto(){
    return(
        <ProdutoContainer>
            <Img src="/images/canela.png" alt="" />
            <div>
                <p>Temperos</p>
                <h4>Canela em pau</h4>
                <p>A partir de <span>R$ 8,90</span></p>
            </div>
            <Button>COMPRAR</Button>
        </ProdutoContainer>
    )
}