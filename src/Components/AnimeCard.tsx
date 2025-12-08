import styled from "styled-components";
import {Link} from "react-router";

type Props = {
    id: number;
    title: string;
    image: string;
}

const Card = styled(Link)`
    width: 180px;
    display: flex;
    flex-direction: column;
    color:#fff;
    padding: 14px;
    box-sizing: border-box;
    border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.2);
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
    
    transition: 0.2s;
    
    height: 300px;
    
    &:hover {
        transform: scale(1.05);
    }
`

const Poster = styled.img`
    width: 100%;
    height: 100%;
    border-radius: 12px;
    margin-bottom: 10px;
`

const Title = styled.div`
    font-size: 15px;
    text-align: center;
`

function AnimeCard({ id, title, image }: Props) {
    return (
        <Card to={`/anime/${id}`}>
            <Poster src={image} alt={title} />
            <Title>{title}</Title>
        </Card>
    );
}

export default AnimeCard;
