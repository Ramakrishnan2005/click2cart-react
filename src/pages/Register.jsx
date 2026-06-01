import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Register() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="col-md-6 mx-auto">

          <div className="card p-4 shadow">

            <h2 className="text-center mb-4">
              Register
            </h2>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Full Name"
            />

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

            <button className="btn btn-success w-100">
              Register
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Register;