import {useParams} from "react-router";
import styled from "styled-components";
import BackButton from "../Components/BackButton.tsx";
import {useQuery} from "@tanstack/react-query";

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
    data: AnimeDetail;
};

const Wrapper = styled.div`
    padding: 30px;
    max-width: 600px;
    margin: 0 auto;
`;

const Poster = styled.img`
    width: 100%;
    border-radius: 14px;
    margin-bottom: 20px;
`;

const Title = styled.h2`
    font-size: 32px;
    margin-bottom: 12px;
`;

const Info = styled.div`
    margin-bottom: 20px;
    opacity: 0.75;
`;

const Synopsis = styled.p`
    line-height: 1.65;
    opacity: 0.9;
`;

function Detail() {
    const { id } = useParams();

    // fetch 함수
    const fetchFn = (id: string) => {
        return fetch(`https://api.jikan.moe/v4/anime/${id}`)
            .then(res => res.json())
            .then((data: ApiResponse) => {
                console.log(data.data);
                return data.data
            })
    }

    // useQuery 사용
    const { data: anime, isLoading } = useQuery({
        queryKey: ["Detail", id],
        queryFn: () => fetchFn(id || ""),
    });

    if (isLoading) return <p>Loading...</p>;
    if (!anime) return <p>Not found</p>;

    return (
        <Wrapper>
            <BackButton />
            <Poster src={anime.images.jpg.large_image_url} alt="image" />
            <Title>{anime.title}</Title>

            <Info>
                <p>year: {anime.year}</p>
                <p>rank: {anime.rank}</p>
                <p>score: {anime.score}</p>
            </Info>

            <div>favorites: {anime.favorites}</div>
            <Synopsis>synopsis: {anime.synopsis}</Synopsis>
        </Wrapper>
    );
}

export default Detail;
