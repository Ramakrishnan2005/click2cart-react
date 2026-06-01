import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";

function Home() {

  const categories = [
    {
      id: 1,
      title: "Fashion",
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1971&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Electronics",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1970&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Shoes",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1970&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Bags",
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1974&auto=format&fit=crop"
    }
  ];

  const products = [
    {
      id: 1,
      title: "Wireless Headphone",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1974&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Smart Watch",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Sports Shoes",
      price: 3499,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1970&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Travel Bag",
      price: 1599,
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1974&auto=format&fit=crop"
    }
  ];

  return (
    <>
      <Navbar />

      {/* Slider */}

      <div
        id="slider"
        className="carousel slide"
        data-bs-ride="carousel"
      >

        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
              className="d-block w-100"
              alt="slider"
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1521334884684-d80222895322?q=80&w=2070&auto=format&fit=crop"
              className="d-block w-100"
              alt="slider"
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
              className="d-block w-100"
              alt="slider"
            />
          </div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#slider"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#slider"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

      {/* Categories */}

      <section className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          SHOP BY CATEGORY
        </h2>

        <div className="row g-4">

          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              image={category.image}
              title={category.title}
            />
          ))}

        </div>

      </section>

      {/* Products */}

      <section className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          TRENDING PRODUCTS
        </h2>

        <div className="row g-4">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
            />
          ))}

        </div>

      </section>

      {/* Offer Banner */}

      <section className="container py-5">

        <div className="offer-banner text-center p-5 bg-dark text-white rounded">

          <h1 className="fw-bold">
            FLAT 50% OFF
          </h1>

          <p className="mt-3">
            On Your First Purchase
          </p>

          <button className="btn btn-light">
            Shop Now
          </button>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Home;