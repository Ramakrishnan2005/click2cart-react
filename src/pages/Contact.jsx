import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <h1 className="text-center mb-5">
          Contact Us
        </h1>

        <form>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Your Name"
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Your Email"
          />

          <textarea
            className="form-control mb-3"
            rows="5"
            placeholder="Message"
          />

          <button className="btn btn-dark">
            Send
          </button>

        </form>

      </div>

      <Footer />
    </>
  );
}

export default Contact;