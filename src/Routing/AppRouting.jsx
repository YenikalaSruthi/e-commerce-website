import { Route, Routes } from "react-router-dom"
import { Home } from "../Pages/Home"
import { Cart } from "../Pages/Cart"
import { UserList } from "../Pages/UserList"
import { Authentication } from "../Pages/Authentication"
import { ProductDetails } from "../Features/Products/ProductDetails"
import { Products } from "../Pages/Products"

export const AppRouting =()=>{
    return(
        <>
        <Routes>
            <Route path="/index" element={<Home/>}/>
            <Route path="/Products" element={<Products/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/userlist" element={<UserList/>}/>
            <Route path="/" element={<Authentication/>}/>
            <Route path="/product/:id" element={<ProductDetails/>}/>
        </Routes>
        </>
    )
}