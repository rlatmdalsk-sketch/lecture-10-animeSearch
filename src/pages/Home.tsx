import {type ChangeEvent, type FormEvent, useState} from "react";
import {useNavigate} from "react-router";
import styled from "styled-components";

const Wrapper = styled.div`
    width: 100vw;
    height: 100dvh;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
`;

const Title = styled.h1`
    font-size: 46px;
    margin-bottom: 12px;
`

const Subtitle = styled.p`
    margin-bottom: 28px;
`

const Form = styled.form`
    width: 100%;
    max-width: 380px;
    display: flex;
    justify-content: center;
`

const Input = styled.input`
    width: 100%;
    padding: 18px;
    box-sizing: border-box;
    font-size: 14px;
    border: 1px solid #333;
    border-radius: 14px;
    background: #1a1a1a;
    color: #fff;
    
    &:focus {
        outline: none;
        border-color: #666666;
    }
`

function Home() {
    const [input, setInput] = useState("");
    const navigate = useNavigate();

    const Onsubmit = (event:FormEvent<HTMLFormElement>) =>{
        event.preventDefault()
        navigate(`/Search?keyword=${input}`)
    }

    const Onchange = (event: ChangeEvent<HTMLInputElement>) =>{
        setInput(event.target.value);
    }


    return <>
        <Wrapper>
            <Title>Anime Explorer</Title>
            <Subtitle>Search any anime from jikan API</Subtitle>


        <Form onSubmit={Onsubmit}>
            <Input
                onChange={Onchange}
                placeholder={"Type a title and press Enter..."} />
        </Form>
        </Wrapper>
    </>
}

export default Home;