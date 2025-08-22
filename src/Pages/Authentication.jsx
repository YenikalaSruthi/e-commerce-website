import { useState } from "react"
import { Login } from "../Features/Authentication/Login"
import { Registration } from "../Features/Authentication/Registration"

export const Authentication=()=>{
    let [state,setstate] = useState(false)

    return(
        <>
        <div className="col-6">
          <button className="btn btn-outline-primary" onClick={()=>setstate(false)}>Singup</button>
          <button className="btn btn-outline-primary" onClick={()=>setstate(true)}>Login</button>
        </div>
<section className="vh-100">
  <div className="container-fluid h-custom">
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col-md-9 col-lg-6 col-xl-5">
        <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
          className="img-fluid" alt="Sample image" />
      </div>
 {state ? <Login /> :<Registration />}
    </div>
  </div>
</section>
</>
    )
}