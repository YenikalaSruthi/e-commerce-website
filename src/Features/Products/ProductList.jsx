import axios from "axios";
import { Link } from "react-router-dom";
import { Loader } from "../../Components/Loader";
import { useEffect, useState } from "react";

export const ProductsList = () => {
  let [ProductsData, setProductsData] = useState([]);
  let [page, setpage] = useState(1);
  let totalProducts = 10;

  useEffect(() => {
    async function productsApi() {
      let { data } = await axios.get("https://dummyjson.com/products/?limit=100");
      console.log(data.products);
      setProductsData(data.products);
    }
    productsApi();
  }, []);

  let pagination = ProductsData.slice((page - 1) * totalProducts, page * totalProducts);

  return (
    <>
    <div className="container mt-5">
      <div className="row gx-4 gy-4">
        {
        pagination.length > 0 ? 
          <>
            {
            pagination.map((product) => (
              <div className="col-12 col-md-3 col-lg-4" key={product.id}>
                <div className="card h-100 shadow">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.thumbnail}
                      className="card-img-top shadow"
                      alt={product.title}
                      style={{ height: "200px", objectFit: "contain" }}
                    />
                  </Link>
                  <div className="card-body h-80">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">
                      {product.description.length > 100
                        ? product.description.slice(0, 100) + "....."
                        : product.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </> : <center> <Loader /> </center>
        }
      </div>

      <div className="row mt-5 justify-content-around">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((btn) => (
          <div className="col-1" key={btn}>
            <button
              className={`btn ${page === btn ? "btn btn-secondary" : "btn btn-primary"}`}
              onClick={() => setpage(btn)}>{btn}</button>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}
