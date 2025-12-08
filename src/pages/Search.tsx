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

function Search() {
    const [result, setResult] = useState<Anime[]>([]);
    const [loading, setLoading] = useState(true);

    const [params] = useSearchParams();
    const keyword = params.get("keyword") || "";

    useEffect(() => {
        fetch(`https://api.jikan.moe/v4/anime?q=${keyword}`)
            .then(res => res.json())
            .then((data:ApiResponse) =>{
                setLoading(false);
                setResult(data.data);
            })
    }, []);


    return <>
        <Wrapper>
            <BackButton />
            <Title>Search Anime</Title>
            {loading && <p>Loading...</p>}
            
            <List>
                {result.map((item,index)=>{
                    return <AnimeCard key={index} id={item.mal_id} title={item.title} image={item.images.jpg.image_url} />
                })}
            </List>
        </Wrapper>
    </>



}

export default Search;