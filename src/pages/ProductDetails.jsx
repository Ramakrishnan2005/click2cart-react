import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ProductDetails() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row">

          <div className="col-md-6">

            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
              className="img-fluid"
              alt="product"
            />

          </div>

          <div className="col-md-6">

            <h2>Wireless Headphone</h2>

            <h3 className="text-success">
              ₹1999
            </h3>

            <p>
              Premium wireless headphones with high
              quality sound and long battery life.
            </p>

            <button className="btn btn-dark">
              Add To Cart
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;