import styled from "styled-components"
import SearchBar from "../../../shared/components/SearchBar"
import Button from "../../../shared/components/Button"
import { MdOutlineEdit, MdDeleteOutline } from "react-icons/md"

const Container = styled.div`
    padding: 10px;

    background-color: #FFFAF3;
    box-sizing: border-box;
    border-radius: 5px;

    h1,thead {
        color: #733521;
    }

`
const Text = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;

    font-size: 0.8em;
`
const Table = styled.table`
    margin-top: 10px;

    width: 100%;

    border-collapse: collapse;
    border-radius: 5px;
    font-size: 0.8em;
    overflow: hidden;
`
const Thead = styled.thead`
    background-color: #F4EBDD;
`
const Th = styled.th`
    padding: 5px;
    text-align: left;

    &:nth-child(1) {
        width: 40%;
    }
    &:nth-child(2) {
        width: 20%;
    }
    &:nth-child(3) {
        width: 20%;
    }
    &:nth-child(4) {
        width: 20%;
    }
`
const Tbody = styled.tbody`
    tr {
        border-bottom: 1px solid #F4EBDD;
    }
`
const Td = styled.td`
    padding: 5px;
    text-align: left;

    color: #AA6B47;
`
export default function Products() {
    return (
        <Container>
            <Text>
                <h1>Produtos</h1>
                <Button>+ NOVO PRODUTO</Button>
            </Text>
            <SearchBar />
            <Table>
                <Thead>
                    <tr>
                        <Th>Produto</Th>
                        <Th>Categoria</Th>
                        <Th>Disponibilidade</Th>
                        <Th>Ações</Th>
                    </tr>
                </Thead>
                <Tbody>
                    <tr>
                        <Td>Canela em pau</Td>
                        <Td>Tempero</Td>
                        <Td><span>Disponivel</span></Td>
                        <Td><MdOutlineEdit size={20}/> <MdDeleteOutline size={20}/></Td>
                    </tr>
                </Tbody>
            </Table>
        </Container>
    )
}