import "../styles/Home.css";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="home-hero">
        <div className="hero-content">
          <h1>Fresh Grocery Store</h1>
          <p>
            Your trusted destination for fresh, organic and healthy groceries.
            We bring farm-fresh products directly to your doorstep with love and care.
          </p>
          <button className="btn btn-success btn-lg mt-3">
            Shop Now
          </button>
        </div>
      </div>

      {/* About Section */}
      <div className="container home-about">
        <h2>Why Choose Fresh Grocery?</h2>
        <p>
          Fresh Grocery Store is committed to providing premium quality food products
          sourced directly from trusted farmers and suppliers. Our goal is to make
          healthy living easy, affordable, and accessible for everyone.
        </p>
        <p>
          From fresh vegetables and fruits to dairy products and daily essentials,
          we ensure that every item meets strict quality standards before reaching you.
        </p>
      </div>

      {/* Grocery Categories */}
      <div className="container home-categories">
        <h2>Our Popular Categories</h2>
        <div className="row">

          <div className="col-md-4">
            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce" alt="Fruits"/>
              <h5>Fresh Fruits</h5>
              <p>
                Hand-picked seasonal fruits rich in vitamins and nutrients
                to keep your family healthy.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e" alt="Vegetables"/>
              <h5>Organic Vegetables</h5>
              <p>
                Naturally grown vegetables without harmful chemicals,
                delivered fresh every day.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="category-card">
              <img src="https://img.freepik.com/free-vector/milk-products-template_1284-14600.jpg?semt=ais_hybrid&w=740&q=80" alt="Dairy"/>
              <h5>Dairy Products</h5>
              <p>
                Pure milk, butter, cheese, and curd sourced from
                hygienic and trusted dairy farms.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Trust Section */}
      <div className="home-trust">
        <div className="container">
          <h2>Trusted by Thousands of Families</h2>
          <p>
            With fast delivery, best prices, and unmatched quality,
            Fresh Grocery Store has become a trusted name in healthy food shopping.
            Your satisfaction is our top priority.
          </p>
        </div>
      </div>
    </>
  );
}

export default Home;
