import styled from "styled-components"
import { MdOutlineLocalGroceryStore, MdOutlinePerson2 } from "react-icons/md"
import Categories from "./components/Categories"
import Products from "./components/Products"

const Main = styled.main`
    height: 100vh;

    background-color: #F4EBDD;
`
const Header = styled.header`
    width: 100%;
    height: 50px;

    display: flex;
    align-items: center;
    justify-content: space-around;

    background-color: #FFFAF3;
    gap: 32px;
`

const Img = styled.img`
    height: 50px;
    object-fit: contain;
`
const HeaderActions = styled.div`
    display: flex;
    align-items: center;
    gap: 24px;
`

const CartButton = styled.button`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    width: 35px;
    height: 35px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;

    svg {
        width: 30px;
        height: 30px;
        color: #733521;
    }

    span {
        position: absolute;
        top: 0;
        right: 0;

        display: flex;
        align-items: center;
        justify-content: center;

        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #733521;
        color: #fffaf3;
        font-size: 11px;
    }
`

const AccountButton = styled.button`
    display: flex;
    align-items: center;
    gap: 8px;

    padding: 0;
    border: 0;
    background: none;
    color: #733521;
    cursor: pointer;

    svg {
        width: 30px;
        height: 30px;
    }

    span {
        font-size: 16px;
    }
`
const Container = styled.div`
    padding: 2%;
    box-sizing: border-box;
    width: 100%;
`
const Text = styled.div`
    font-size: 0.8em;

    h1 {
        color: #733521;
    }
    p {
        color: #AA6B47;
    }
`
const Sections = styled.div`
    margin-top: 10px;

    width: 100%;

    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
`
export default function CatalogManagement() {
    return (
        <Main>
            <Header>
                <HeaderActions>
                    <CartButton type="button" aria-label="Abrir carrinho">
                        <MdOutlineLocalGroceryStore />
                        <span>0</span>
                    </CartButton>

                    <AccountButton type="button">
                        <MdOutlinePerson2 />
                        <span>Daniell</span>
                    </AccountButton>
                </HeaderActions>
            </Header>
            <Container>
                <Text>
                    <h1>Catálogo</h1>
                    <p>Gerencie as categorias e os produtos da sua loja.</p>
                </Text>
                <Sections>
                    <Categories/>
                    <Products/>
                </Sections>
            </Container>
        </Main>
    )
}            