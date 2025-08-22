import { Link } from "react-router-dom"
import image1 from "../assets/image1.jpg"
import { useSelector } from "react-redux"



export const Header=()=>{
   let cartValue = useSelector(state => state.cart)
    return(
        <>
        <nav className="navbar navbar-expand-lg ">
  <div className="container-fluid">
    <img src={image1} alt="" />
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" to='/index'>Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to='/products'>Products</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to='/cart'>Cart <sup>{cartValue.length}</sup></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to='/userList'>UserList</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to='/'>Authentication</Link>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
        </>
    )
}