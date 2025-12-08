import {BrowserRouter, Route, Routes} from "react-router";
import GlobalStyle from "./styles/GlobalStyle.ts";
import Home from "./pages/Home.tsx";
import Search from "./pages/Search.tsx";
import Detail from "./pages/Detail.tsx";


function App() {

  return (
    <>
        <GlobalStyle />
        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<Home />}></Route>
                <Route path={"/Search"} element={<Search />}></Route>
                <Route path={"/anime/:id"} element={<Detail />}></Route>
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
