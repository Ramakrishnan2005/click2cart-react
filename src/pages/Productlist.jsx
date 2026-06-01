import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

function ProductList() {

  const products = [
    {
      id:1,
      title:"Wireless Headphone",
      price:1999,
      image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
      id:2,
      title:"Smart Watch",
      price:2499,
      image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <h1 className="text-center mb-5">
          Products
        </h1>

        <div className="row">

          {products.map((product)=>(
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
            />
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default ProductList;