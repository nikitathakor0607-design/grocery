import "../styles/About.css";

function About() {
  return (
    <>
      {/* Banner Section */}
      <div className="about-banner">
        <div className="about-banner-content">
          <h1>About Fresh Grocery Store</h1>
          <p>
            Delivering freshness, quality, and trust to every household.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="container about-story">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2>Our Story</h2>
            <p>
              Fresh Grocery Store started with a simple idea – to connect
              farmers directly with customers and eliminate unhealthy food
              practices. We believe that everyone deserves access to fresh,
              safe, and nutritious food.
            </p>
            <p>
              Over the years, we have partnered with local farmers and
              suppliers who follow ethical and sustainable farming methods.
              This ensures that our customers receive only the best quality
              products.
            </p>
          </div>
          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e"
              alt="Our Story"
              className="about-img"
            />
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="about-mission">
        <div className="container">
          <h2>Our Mission & Vision</h2>
          <p>
            Our mission is to promote healthy living by offering organic,
            fresh, and affordable groceries. We aim to become the most
            trusted grocery brand by maintaining transparency, quality,
            and customer satisfaction.
          </p>
        </div>
      </div>

      {/* What We Offer */}
      <div className="container about-offer">
        <h2>What We Offer</h2>
        <div className="row">

          <div className="col-md-4">
            <div className="offer-card">
              <img
                src="https://media.istockphoto.com/id/529664572/photo/fruit-background.jpg?s=612x612&w=0&k=20&c=K7V0rVCGj8tvluXDqxJgu0AdMKF8axP0A15P-8Ksh3I="
                alt="Fruits"
              />
              <h5>Fresh Fruits</h5>
              <p>
                Seasonal and hand-picked fruits rich in nutrients and natural
                flavors.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="offer-card">
              <img
                src="https://www.thegardener.co.za/wp-content/uploads/2018/05/Fotolia_93014626_Subscription_Monthly_M.jpg"
                alt="Vegetables"
              />
              <h5>Organic Vegetables</h5>
              <p>
                Chemical-free vegetables grown using sustainable farming
                practices.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="offer-card">
              <img
                src="https://5.imimg.com/data5/PJ/HS/JX/IOS-36862728/product-jpeg.png"
                alt="Dairy"
              />
              <h5>Dairy Products</h5>
              <p>
                Pure and hygienic milk, butter, cheese, and curd products.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Values Section */}
      <div className="about-values">
        <div className="container">
          <h2>Our Core Values</h2>
          <p>
            Quality, freshness, sustainability, and customer trust are at
            the heart of everything we do. We constantly strive to improve
            our services and bring healthy food closer to you.
          </p>
        </div>
      </div>
    </>
  );
}

export default About;
