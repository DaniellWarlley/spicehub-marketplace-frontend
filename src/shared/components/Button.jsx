import styled from "styled-components"

const StyledButton = styled.button`
    padding: 5px;
    margin-top: 5px;
    margin-bottom: 1%;

    height: 35px;
    width: 100%;

    background-color: ${(props) => props.$variant ? 'transparent' : '#733521'};
    color: ${(props) => props.$variant ? '#733521' : '#FFFAF3'};
    border: ${(props) => props.$variant ? '1px solid #733521' : '0'};
    border-radius: 3px;
    cursor: pointer;

    transition: all ease 0.3s;

    &:hover {
        background-color: #602e1d;
        color: #FFFAF3;
    }
`

export default function Button({ children, onClick, variant, type}){
    return(
        <>
            <StyledButton onClick={onClick} $variant={variant} type={type}>
                {children}
            </StyledButton>
        </>
    )
}