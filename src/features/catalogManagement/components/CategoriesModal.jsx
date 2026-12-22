import Button from "../../../shared/components/Button"
import Input from '../../../shared/components/Input'
import { styled } from 'styled-components'
import useCategoryForm from '../hooks/useCategoryForm'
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

    display: flex;
    flex-direction: column;
    background-color: #FFFAF3;
    border-radius: 5px;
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
const ButtonsContainer = styled.div`
    margin-top: 5%;

    display: flex;
    justify-content: flex-end;

    gap: 5px;
`

export default function CategoriesModal(){
    const { register, errors, handleSubmit, onSubmit, isPending, isOpen, handleOpen, handleClose } = useCategoryForm()

    return(
        <>
            <ButtonContainer>
                <Button onClick={handleOpen} type="button">+ NOVA CATEGORIA</Button>
            </ButtonContainer>

            { isOpen && (
                <Overlay>            
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        {isPending && (
                            <Loading/>
                        )}
                        <Text>
                            <h1>Criar Categoria</h1>
                            <p>Cadastre uma nova categoria para organizar os produtos.</p>
                        </Text>

                        <Input placeholder="Ex: Temperos, ervas, ..." label="Nome da categoria" register={register} name='name' errors={errors.name?.message}/>

                        <ButtonsContainer>
                            <Button variant={true} onClick={handleClose} type="button">Cancelar</Button>
                            <Button type="submit" disabled={isPending}>Criar categoria</Button>
                        </ButtonsContainer>
                    </Form>
                </Overlay>
            )}
            
        </>
    )
}