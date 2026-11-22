import styled from "styled-components"

const StyledButton = styled.button`
    padding: 5px;
    margin-top: 5px;
    margin-right: 5px;
    margin-bottom: 1%;

    height: 35px;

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

export default function Filter({ text, variant }){
    return(
        <>
            <StyledButton $variant={!variant}>{text}</StyledButton>
        </>
    )
}