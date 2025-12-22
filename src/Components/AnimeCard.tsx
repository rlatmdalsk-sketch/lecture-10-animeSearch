import {Link} from "react-router";
import {twMerge} from "tailwind-merge";

type Props = {
    id: number;
    title: string;
    image: string;
}


function AnimeCard({id, title, image}: Props) {
    return (
        <Link className={twMerge(
            ["w-[180px]", "p-3.5", "box-border", "h-[300px]"],
            ["flex", "flex-col"],
            ["text-white", "border", "border-gray-800", "bg-gray-900", "rounded-lg"],
            ["transition-all", "duration-200"],
            ["hover:scale-[1.05]", "hover:shadow-xl"]
        )}
              to={`/anime/${id}`}>
            <img className={twMerge(
                ["w-full","h-full","rounded-md","mb-2.5"]
            )}
                src={image} alt={title}/>
            <div className={twMerge(
                "text-lg","text-center"
            )}>{title}</div>
        </Link>
    );
}

export default AnimeCard;
