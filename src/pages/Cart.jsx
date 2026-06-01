import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Cart() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <h1 className="mb-4">
          Shopping Cart
        </h1>

        <div className="card p-4">

          <h5>Wireless Headphone</h5>

          <p>Price: ₹1999</p>

          <button className="btn btn-danger">
            Remove
          </button>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Cart;