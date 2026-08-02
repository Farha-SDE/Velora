import { Routes, Route } from "react-router-dom";

import  MainLayout  from "../layouts/MainLayout";
import Cart from "../pages/Cart";
import Home from "../pages/Home";
import Login  from "../pages/Login";
import Product from "../pages/Product";
import ProductDetails from "../pages/ProductDetails";
import Register from "../pages/Register";

function AppRoutes(){
    return (
        <Routes>
<Route path="/" element= {<MainLayout/>}>
<Route index element = {<Home/>} />
<Route path = "cart" element = {<Cart/>}/>
<Route path = "login" element = {<Login/>}/>
<Route path = "product" element = {<Product/>}/>
<Route path = "product/:id" element = {<ProductDetails/>}/>
<Route path = "register" element = {<Register/>}/>

</Route>



        </Routes>
    )
}

export default AppRoutes;