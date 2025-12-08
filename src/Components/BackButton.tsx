import {useNavigate} from "react-router";
import styled from "styled-components";

const Button = styled.button`
    padding: 10px 16px;
    margin-bottom: 20px;
    border-radius: 12px;
    background: #1a1a1a;
    color:#fff;
    border: 1px solid #333;
    font-size: 15px;
    
    &:hover {
        cursor: pointer;
    }
`

function BackButton() {
    const navigate = useNavigate();
    return <>
        <Button onClick={() => {
            navigate(-1);
        }}>&larr; Back
        </Button>
    </>
}

export default BackButton;