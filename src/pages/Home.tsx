import {type ChangeEvent, type FormEvent, useState} from "react";
import {useNavigate} from "react-router";
import {twMerge} from "tailwind-merge";

function Home() {
    const [input, setInput] = useState("");
    const navigate = useNavigate();

    const Onsubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        navigate(`/Search?keyword=${input}`)
    }

    const Onchange = (event: ChangeEvent<HTMLInputElement>) => {
        setInput(event.target.value);
    }


    return <>
        <div className={twMerge(
            ["w-screen", "h-dvh"],
            ["flex", "flex-col", "justify-center", "items-center"])}>
            <h1 className={twMerge(["text-5xl", "font-bold", "mb-3"])}>Anime Explorer</h1>
            <p className={twMerge(["mb-7"])}>Search any anime from jikan API</p>

            <form onSubmit={Onsubmit} className={twMerge("w-full", "max-w-[380px]")}>
                <input className={twMerge(["w-full", "p-4", "box-border"],
                    ["text-lg","border","border-gray-500","rounded-lg"],
                    ["bg-[#1a1a1a]", "text-white"],
                    ["focus:outline-none", "focus:border-slate-200"]
                    )}
                    onChange={Onchange}
                    placeholder={"Type a title and press Enter..."}/>
            </form>
        </div>
    </>
}

export default Home;