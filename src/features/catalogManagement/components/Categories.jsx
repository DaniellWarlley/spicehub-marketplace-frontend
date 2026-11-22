import styled from "styled-components"
import SearchBar from "../../../shared/components/SearchBar"
import Button from "../../../shared/components/Button"
import { MdOutlineEdit, MdDeleteOutline  } from "react-icons/md"
import CategoriesModal from "./CategoriesModal"
import useCatalogQuery from "../../catalog/hooks/useCatalogQuery"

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
        width: 50%;
    }
    &:nth-child(2) {
        width: 25%;
    }
    &:nth-child(3) {
        width: 25%;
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
export default function Categories(){
    const { data } = useCatalogQuery()
    return (
        <Container>
            <Text>
                <h1>Categorias</h1>
                <CategoriesModal />
            </Text>
            <SearchBar/>
            <Table>
                <Thead>
                    <tr>
                        <Th>Nome</Th>
                        <Th>Produtos</Th>
                        <Th>Ações</Th>
                    </tr>
                </Thead>
                <Tbody>
                    {data?.map((category) => (
                        <tr key={category?._id}>
                            <td>{category.name}</td>
                            <Td>0</Td>
                            <Td><MdOutlineEdit size={20}/> <MdDeleteOutline size={20}/></Td>
                        </tr>
                    ))}
                </Tbody>
            </Table>
        </Container>
    )
}