import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";


export const Registration = ()=>{
    let navigate = useNavigate()
    // Onchange
    let [name,setName] =useState('');
    let [email,setEmail]=useState('')
     let [password,setPassWord] =useState('');
    let [mobile,setmobile]=useState('')
// ErrMessage
    let [errName,seterrName] =useState('');
    let [errEmail,seterrEmail]=useState('')
     let [Errpassword,setErrpassword] =useState('');
    let [Errmobile,SetErrmobile]=useState('')
 async function handleRegistor() {
        let apiErr = 0;
        if (name.length<=0) {
            seterrName('Fill the Box')
            apiErr++
        } else {
            seterrName('')
        }
        if (email.length<=0) {
            seterrEmail('Fill the Box')
            apiErr++
        } else {
            seterrEmail('')
        }
        if (password.length<=0) {
            setErrpassword('Fill the Box')
            apiErr++
        } else {
            setErrpassword('')
        }
        if (mobile.length<=0) {
            SetErrmobile('Fill the Box')
            apiErr++
        } else {
            SetErrmobile('')
        }
        if (apiErr) {
            console.log('TotalErrs ', apiErr);   
        }
        try {
            let userData = await axios.post('http://localhost:3005/',{
                name:name,
                password:password,
                email:email,
                mobile:mobile
            })
            setTimeout(()=>{
                navigate('/index')
            },2000)
        } catch (err) {
            console.log(err);
        }
    }
    return(
        <>
         <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1 shadow" >
                <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Sign up</p>
                <form className="mx-1 mx-md-4">
                  <div className="d-flex flex-row align-items-center mb-4">
                    <i className="fas fa-user fa-lg me-3 fa-fw"></i>
                    <div data-mdb-input-init className="form-outline flex-fill mb-0">
                        {/* UserName */}
                          <label className="form-label" htmlFor="form3Example1c">Your Name</label>
                      <input type="text" id="form3Example1c" className="form-control" onChange={(e)=>setName(e.target.value)}/>
                    <p className="text-danger">{errName}</p>
                    </div>
                  </div>
                  <div className="d-flex flex-row align-items-center mb-4">
                    <i className="fas fa-envelope fa-lg me-3 fa-fw"></i>
                    <div data-mdb-input-init className="form-outline flex-fill mb-0">
                    {/* Email */}
                    <label className="form-label" htmlFor="form3Example3c">Your Email</label>
                      <input type="email" id="form3Example3c" className="form-control" onChange={(e)=>setEmail(e.target.value)}/>
                    <p className="text-danger">{errEmail}</p>
                    </div>
                  </div>
                  <div className="d-flex flex-row align-items-center mb-4">
                    <i className="fas fa-lock fa-lg me-3 fa-fw"></i>
                    <div data-mdb-input-init className="form-outline flex-fill mb-0">
                        {/* password */}
                       <label className="form-label" htmlFor="form3Example4c">Password</label>
                      <input type="password" id="form3Example4c" className="form-control" onChange={(e)=>setPassWord(e.target.value)} />
                      <p className="text-danger">{Errpassword}</p>
                    </div>
                  </div>
                  <div className="d-flex flex-row align-items-center mb-4">
                    <i className="fas fa-key fa-lg me-3 fa-fw"></i>
                    <div data-mdb-input-init className="form-outline flex-fill mb-0">
                        {/* MobileNumber */}
                    <label className="form-label" htmlFor="form3Example4cd">Repeat your MobileNumber</label>
                      <input type="text" id="form3Example4cd" className="form-control"  onChange={(e)=>setmobile(e.target.value)}/>
                   <p className="text-danger">{Errmobile}</p>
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