import {useEffect, useState} from "react";
import {useParams} from "react-router";
import styled from "styled-components";
import BackButton from "../Components/BackButton.tsx";

type AnimeDetail = {
    title: string;
    synopsis: string;
    year: number;
    score: number;
    rank: number;
    favorites: number;
    images: {
        jpg: {
            large_image_url: string;
        }
    }
}

type ApiResponse = {
    data: AnimeDetail
}

const Wrapper = styled.div`
    padding: 30px;
    max-width: 600px;
    margin: 0 auto;
`

const Poster = styled.img`
    width: 100%;
    border-radius: 14px;
    margin-bottom: 20px;
`

const Title = styled.h2`
    font-size: 32px;
    margin-bottom: 12px;
`

const Info = styled.div`
    margin-bottom: 20px;
    opacity: 0.75;
`
const Synopsis = styled.p`
    Line-height: 1.65;
    opacity: 0.9;
`

function Detail() {
    const [anime, setAnime] = useState<AnimeDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const {id} = useParams();

    useEffect(() => {
        fetch(`https://api.jikan.moe/v4/anime/${id}`)
            .then(res => res.json())
            .then((data: ApiResponse) => {
                setAnime(data.data);
                setLoading(false);
            })
    }, [id]);

    if (loading) return <p>Loading...</p>
    if (!anime) return <p>Not found</p>;

    return <>
        <Wrapper>
            <BackButton />
            <Poster src={anime.images.jpg.large_image_url} alt="image"/>
            <Title>{anime.title}</Title>
            <Info>
                <p>year: {anime.year}</p>
                <p>rank:{anime.rank}</p>
                <p>score:{anime.score}</p>
            </Info>
            <div>favorites:{anime.favorites}</div>
            <Synopsis>synopsis:{anime.synopsis}</Synopsis>
        </Wrapper>
    </>
}

export default Detail;