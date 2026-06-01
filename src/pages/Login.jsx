import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="col-md-6 mx-auto">

          <div className="card p-4 shadow">

            <h2 className="text-center mb-4">
              Login
            </h2>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
            />

            <button className="btn btn-danger w-100">
              Login
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Login;