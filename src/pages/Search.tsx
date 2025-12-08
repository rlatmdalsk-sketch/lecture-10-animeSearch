import {useEffect, useState} from "react";
import {useSearchParams} from "react-router";
import styled from "styled-components";
import AnimeCard from "../Components/AnimeCard.tsx";
import BackButton from "../Components/BackButton.tsx";

export type Anime = {
    mal_id: number;
    title: string;
    images: {
        jpg: {
            image_url: string;
        };
    };
};

type ApiResponse = {
    data: Anime[];
}

const Wrapper = styled.div`
    padding: 30px;
`

const Title = styled.h2`
    font-size: 32px;
    text-align: center;
    margin-bottom: 24px;
`

const List = styled.div`
    display: flex;
    margin-top: 20px;
    flex-wrap: wrap;
    gap:20px;
    justify-content: center;
`

const Form = styled.form`
    display: flex;
    justify-content: center;
    margin-bottom: 30px;
    gap: 10px;
`;

const Input = styled.input`
    padding: 12px; 18px;
    width: 260px;
    border-radius: 12px;
    font-size: 16px;
    background: #1a1a1a;
    color: #ffffff;
    border: 1px solid #333;
`

const Button = styled.button`
    padding: 12px 20px;
    border-radius: 12px;
    border:1px solid #333;
    background: #222;
    color:#fff;
    cursor: pointer;
`


function Search() {
    //useSearchParams는 배열을 반환하는데 useState와 똑같은 기능을 하는 녀석 2개반환
    const [params,setParams] = useSearchParams();
    const keyword = params.get("keyword") || "";

    const [result, setResult] = useState<Anime[]>([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState(keyword) ||"";



    useEffect(() => {
        fetch(`https://api.jikan.moe/v4/anime?q=${keyword}`)
            .then(res => res.json())
            .then((data:ApiResponse) =>{
                setLoading(false);
                setResult(data.data);
            })
    }, [keyword]);


    return <>
        <Wrapper>
            <BackButton />
            <Title>Search Anime</Title>
            {loading && <p>Loading...</p>}

            <Form  onSubmit={(event) =>{
                event.preventDefault()
                setParams({keyword:query})

            }}>
                <Input placeholder={"Search Title..."} value={query}
                onChange={event =>setQuery(event.target.value)}
                />
                <Button>Search</Button>
            </Form>
            
            <List>
                {result.map((item,index)=>{
                    return <AnimeCard key={index} id={item.mal_id} title={item.title} image={item.images.jpg.image_url} />
                })}
            </List>
        </Wrapper>
    </>



}

export default Search;