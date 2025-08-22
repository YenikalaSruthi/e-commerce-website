import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { Loader } from "../../Components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { ADDTOCART, REMOVEFROMCART } from "../Cart/CartSlice";

export const ProductDetails = () => {
    let dispatch = useDispatch()
    let [productD, setProductD] = useState({})
    let { id } = useParams()
    console.log(id);
    useEffect(() => {
        async function dataApi() {
            let { data } = await axios.get(`https://dummyjson.com/products/${id}`)
            console.log(data);
            setProductD(data);

        }
        dataApi()
    }, [])

    return (
        <>
            <div className="container mt-5 mb-5">
                <div className="row">

                    {
                        Object.keys(productD.length > 0) ?
                            <>
                                <div className="row shadow">
                                    <div className="col-8 p-4">
                                        <img src={productD.thumbnail} className="shadow" style={{height:'500px',objectFit:'contain'}} alt="" />
                                    </div>
                                    <div className="col-4">
                                      
                                        <h1>{productD.title}</h1>
                                        <mark>RS:{productD.price}</mark>
                                        <p>{productD.description}</p>
                                        <br />
                                        <br />

                                        <p>Rating:{productD.rating}</p>
                                        <button className="btn btn-outline-primary m-3" onClick={() => dispatch(ADDTOCART({...productD,quantity:1 }))}>ADD TO CART</button>
                                        <button className="btn btn-outline-danger m-3" onClick={() => dispatch(REMOVEFROMCART(productD.id))}>REMOVE</button>
                                    </div>

                                </div>
                            </> :
                            <>
                                <Loader />
                            </>

                    }
                </div>
            </div>
        </>
    )
}
