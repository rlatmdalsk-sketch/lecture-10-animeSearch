import { useState } from "react";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { twMerge } from "tailwind-merge";
import AnimeCard from "../Components/AnimeCard.tsx";

export type Anime = {
    mal_id: number;
    url: string;
    images: {
        jpg: {
            image_url: string;
        };
    };
    title: string;
};
type ApiResponse = {
    data: Anime[];
};

const fetchFn = (keyword: string) => {
    return fetch(`https://api.jikan.moe/v4/anime?q=${keyword}`)
        .then((res) => res.json())
        .then((data: ApiResponse) => data.data);
};
function Search() {
    const [params, setParams] = useSearchParams();
    const keyword = params.get("keyword") || "";

    const [query, setQuery] = useState(keyword);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["search", keyword],
        queryFn: () => fetchFn(keyword),
    });

    return (
        <div className={"p-7.5"}>
            <h1 className={twMerge("text-4xl", "text-center", "mb-6")}>
                Search Anime
            </h1>
            {isLoading && <p>Loading...</p>}
            {isError && <p>Error</p>}
            <form
                className={twMerge("mb-7", [
                    "flex",
                    "justify-center",
                    "gap-2.5",
                ])}
                onSubmit={(event) => {
                    event.preventDefault();
                    setParams({ keyword: query });
                }}
            >
                <input
                    className={twMerge(
                        ["w-260px", "px-4.5", "py-3"],
                        ["border", "border-gray-600", "rounded-lg"],
                        ["text-white", "bg-[#1a1a1a]"],
                    )}
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                    }}
                    placeholder={"Search Title..."}
                />
                <button
                    className={twMerge(
                        ["px-5", "py-3", "cursor-pointer"],
                        ["border", "border-gray-600", "rounded-lg"],
                        ["text-white", "bg-[#1a1a1a]"],
                    )}
                >
                    Search
                </button>
            </form>
            {!isError && data && (
                <div
                    className={twMerge([
                        "flex",
                        "flex-wrap",
                        "gap-5",
                        "justify-center",
                        "mt-5",
                    ])}
                >
                    {data.map((item, index) => {
                        return (
                            <AnimeCard
                                key={index}
                                id={item.mal_id}
                                title={item.title}
                                image={item.images.jpg.image_url}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default Search;
