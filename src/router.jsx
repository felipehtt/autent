import { Route, BrowserRouter, Routes } from "react-router-dom";
import Home from "./pages/home";
import Login from "./pages/login";

export default function Navegacao() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/home" element={<Home />}/>
                <Route path="/" element={<Login />}/>

            </Routes>

        </BrowserRouter>

    )

}