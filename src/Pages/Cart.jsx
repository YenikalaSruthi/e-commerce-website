import { useDispatch, useSelector } from "react-redux"
import { DEC, INC, REMOVEFROMCART } from "../Features/Cart/CartSlice"

export const Cart= ()=>{

    let cartData =  useSelector(state => state.cart)
    let dispatch = useDispatch()
    return(
        <>
        <div className="container">
        <h1><i>CART PAGE</i></h1>
         {
            cartData.map(item =>(
            
             <div className="row border border-light rounded my-3 p-4 shadow">
                    <div className="col-8">
                    <img src={item.thumbnail} style={{width:'70%', height:'200px'}} alt="" />
                    </div>
              <div className="col-4">
                    <h1 className="mb-5">{item.title}</h1>
                    <button className="btn btn-warning mx-3" onClick={()=>dispatch(INC(item.id))} >+</button>
                    <sup className="fs-2">{item.quantity}</sup>
                    <button className="btn btn-danger mx-3"  onClick={()=>dispatch(DEC(item.id))}>-</button>
                    <button className="btn btn-danger mx-3"  onClick={()=>dispatch(REMOVEFROMCART(item.id))}>Remove</button>
              </div>
            </div>
                
            ))
        }

       </div>
        </>
    )
}