import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer-section bg-dark text-white">
      <div className="container py-5">
        <div className="row">

          {/* Store Info */}
          <div className="col-md-4 mb-4">
            <h4 className="footer-title">Fresh Grocery Store</h4>
            <p className="footer-text">
              Fresh Grocery Store is your one-stop destination for premium
              quality groceries. We provide farm-fresh vegetables, fruits,
              grains, dairy products, and daily essentials at affordable prices.
            </p>
            <p className="footer-text">
              Our commitment is to deliver freshness, quality, and trust
              straight to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>Home</li>
              <li>About Us</li>
              <li>Products</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="col-md-3 mb-4">
            <h4 className="footer-title">Customer Support</h4>
            <p className="footer-text">📞 Phone: +91 98765 43210</p>
            <p className="footer-text">📧 Email: support@freshgrocery.com</p>
            <p className="footer-text">
              🕒 Support Hours: <br />
              Monday - Saturday: 8:00 AM – 10:00 PM
            </p>
          </div>

          {/* Newsletter */}
          <div className="col-md-3 mb-4">
            <h4 className="footer-title">Newsletter</h4>
            <p className="footer-text">
              Subscribe to our newsletter to get updates on new products,
              discounts, and healthy food tips.
            </p>
            <input
              type="email"
              className="form-control mb-2"
              placeholder="Enter your email"
            />
            <button className="btn btn-success w-100">
              Subscribe
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom text-center">
        <p>
          Fresh Grocery Store | Thank You
        </p>
      </div>
    </footer>
  );
}

export default Footer;
