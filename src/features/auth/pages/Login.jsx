import styled, { keyframes } from "styled-components"
import Input from "../../../shared/components/Input.jsx"
import { MdLockOutline, MdOutlineEmail } from "react-icons/md"
import { useNavigate } from "react-router-dom"
import useLog from "../hooks/useLog"
import Loading from '../../../shared/components/Loading.jsx'
import useEmailVerificationStore from "../store/useEmailVerificationStore.js"
import Button from "../../../shared/components/Button.jsx"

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
const Options = styled.div`
    margin-top: 5%;

    width: 100%;

    display: flex;
    justify-content: space-between;

    color: #C78C64;

    p{
        cursor: pointer;
    }
`
const ButtonContainer = styled.div`
    display:flex;
    flex-direction: column;
    align-items: center;
`

export default function Login(){
    const navigate = useNavigate()
    const { register, errors, handleSubmit, onSubmit, isSubmitting, getValues } = useLog()
    const setEmail = useEmailVerificationStore((state) => state.setEmail)

    return(
        <Form onSubmit={handleSubmit(onSubmit)}>
            {isSubmitting && (
                <Loading/>
            )}
            <TitleContainer>
                <p>Bem-vindo de volta</p>
                <h1>Entre na sua conta</h1>
                <p>Informe seus dados para continuar a experiência</p>
            </TitleContainer>
            <Input type="text" placeholder="seuemail@gmail.com" label="E-MAIL" icon={MdOutlineEmail} name="email" register={register} errors={errors.email?.message}/>
            <Input type="password" placeholder="Digite sua senha" label="SENHA" icon={MdLockOutline} name="password" register={register} errors={errors.password?.message}/>
            <Options>
                <p onClick={() => {
                    setEmail(getValues('email'))
                    navigate('/recuperarSenha')
                }}>
                    esqueci minha senha
                </p>
            </Options>
            <ButtonContainer>
                <Button type="submit">ENTRAR NA MINHA CONTA</Button>
                <p>Ainda não tem uma conta? <span onClick={() => navigate("/register")}>Clique aqui.</span></p>
            </ButtonContainer>
        </Form>
    )
}
