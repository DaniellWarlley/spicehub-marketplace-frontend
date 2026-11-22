import styled, { keyframes } from "styled-components"
import Input from "../../../shared/components/Input"
import { MdLockOutline, MdOutlineEmail, MdOutlinePerson2 } from "react-icons/md"
import { useNavigate } from "react-router-dom"
import useCad from "../hooks/useCad"
import Loading from "../../../shared/components/Loading"
import Button from "../../../shared/components/Button"

const aparecer = keyframes`
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`
const Form = styled.form`
    position: relative;
    
    height: 70%;
    width: 50%;

    display: flex;
    justify-content: center;
    flex-direction: column;

    @media (max-width: 880px) {
        height: 75%;
        width: 70%;
    }

    animation: ${aparecer} 0.3s ease;
`
const TitleContainer = styled.div`
    margin-bottom: 5%;
    
    font-size: 0.9em;
    
    h1 {
        color: #733521;
    }
    p {
        color: #AA6B47;
    }
`
const ButtonContainer = styled.div`
    display:flex;
    flex-direction: column;
    align-items: center;
`

export default function Register(){
    const navigate = useNavigate()
    const { register, onSubmit, handleSubmit, errors, isSubmitting } = useCad()
    
    return(
        <Form onSubmit={handleSubmit(onSubmit)}>
            { isSubmitting && (
                <Loading/>
            )}
            <TitleContainer>
                <p>Bem-vindo</p>
                <h1>Crie sua conta</h1>
                <p>Informe seus dados para continuar a experiência</p>
            </TitleContainer>

            <Input type="text" placeholder="Digite seu nome" label="NOME" icon={MdOutlinePerson2} register={register} name='name' errors={errors.name?.message}/>
            <Input type="text" placeholder="seuemail@gmail.com" label="E-MAIL" icon={MdOutlineEmail} register={register} name='email' errors={errors.email?.message}/>
            <Input type="password" placeholder="Digite sua senha" label="SENHA" icon={MdLockOutline} register={register} name='password' errors={errors.password?.message}/>
            
            <ButtonContainer>
                <Button type="submit" >CRIAR CONTA</Button>
                <p>Já tem uma conta? <span onClick={() => navigate("../")}>Clique aqui.</span></p>
            </ButtonContainer>
        </Form>
    )
}