import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <h1 className="text-center mb-4">
          About Click2Cart
        </h1>

        <p className="text-center">
          Click2Cart is an online shopping platform that
          provides fashion, electronics, accessories,
          and many more products at affordable prices.
        </p>

      </div>

      <Footer />
    </>
  );
}

export default About;