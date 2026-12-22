import styled from "styled-components"
import useCatalogQuery from "../../features/catalog/hooks/useCategoryQuery"

const SelectContainer = styled.div`
    display: flex;
    flex-direction: column;

    label{
        color: #733521;
    }
    p{
        margin-top: 5px;

        color: #EF4444;
    }
`
const NativeSelect = styled.select`
    height: 30px;

    background-color: #FFFAF3;
    border: 2px solid #F4EBDD;
    border-radius: 2px;

    color: #AA6B47;
`

export default function Select({register, errors}){
    const { data } = useCatalogQuery()

    return (
        <SelectContainer>
            <label htmlFor="categoryId">Categoria</label>
            <NativeSelect id="categoryId" defaultValue='' {...register('categoryId')}>
                {data?.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                ))}
            </NativeSelect>

            {errors && <p>{errors}</p>}
        </SelectContainer>
    )
}