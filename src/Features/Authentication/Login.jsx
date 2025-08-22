export const Login = ()=>{
    return(
        <>
        
         <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1 shadow" >
                <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">LogIn</p>
                <form className="mx-1 mx-md-4">
                   {/* Email */}
                  <div className="d-flex flex-row align-items-center mb-4">
                    <i className="fas fa-envelope fa-lg me-3 fa-fw"></i>
                    <div data-mdb-input-init className="form-outline flex-fill mb-0">
                   
                    <label className="form-label" htmlFor="form3Example3c">Your Email</label>
                      <input type="email" id="form3Example3c" className="form-control" />
                    <p className="text-danger">{ }</p>
                    </div>
                  </div>
                  <div className="d-flex flex-row align-items-center mb-4">
                    <i className="fas fa-lock fa-lg me-3 fa-fw"></i>
                    <div data-mdb-input-init className="form-outline flex-fill mb-0">
                        {/* password */}
                       <label className="form-label" htmlFor="form3Example4c">Password</label>
                      <input type="password" id="form3Example4c" className="form-control"  />
                      <p className="text-danger">{ }</p>
                    </div>
                  </div>
                  <div className="d-flex justify-content-center mx-4 mb-3 mb-lg-4">
                    <button  type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-lg" onClick={()=>handleRegistor()}>Register</button>
                  </div>

                </form>
              </div>
        </>
    )
}