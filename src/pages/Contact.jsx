import "../styles/Contact.css";

function Contact() {
  return (
    <>
      {/* Banner Section */}
      <div className="contact-banner">
        <div className="contact-banner-content">
          <h1>Contact Fresh Grocery Store</h1>
          <p>We are here to assist you with all your grocery needs.</p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="container contact-info">
        <div className="row">

          <div className="col-md-4">
            <div className="info-card">
              <h5>📍 Address</h5>
              <p>Green Market Street,<br />Ahmedabad, India</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="info-card">
              <h5>📞 Phone</h5>
              <p>+91 98765 43210<br />+91 91234 56789</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="info-card">
              <h5>📧 Email</h5>
              <p>support@freshgrocery.com<br />help@freshgrocery.com</p>
            </div>
          </div>

        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form-section">
        <div className="container">
          <h2>Send Us a Message</h2>
          <p>Fill out the form below for any questions or inquiries.</p>
          <form className="contact-form">
            <div className="row">
              <div className="col-md-6 mb-3">
                <input type="text" className="form-control" placeholder="Your Name" />
              </div>
              <div className="col-md-6 mb-3">
                <input type="email" className="form-control" placeholder="Your Email" />
              </div>
            </div>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Subject" />
            </div>
            <div className="mb-3">
              <textarea className="form-control" rows="4" placeholder="Your Message"></textarea>
            </div>
            <button className="btn btn-success btn-lg w-100">Send Message</button>
          </form>
        </div>
      </div>

      {/* Grocery Information */}
      <div className="container contact-grocery">
        <h2>Our Fresh Products</h2>
        <div className="row">

          <div className="col-md-4">
            <div className="grocery-card">
              <img src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce" alt="Fruits" />
              <h5>Fresh Fruits</h5>
              <p>Reach out to know availability of seasonal fruits and offers.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="grocery-card">
              <img src="https://d1hm90tax3m3th.cloudfront.net/web/vegetables.jpg" alt="Vegetables" />
              <h5>Organic Vegetables</h5>
              <p>Get information on fresh, organic vegetables sourced daily.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="grocery-card">
              <img src="https://img-cdn.publive.online/fit-in/640x360/filters:format(webp)/afaqs/media/media_files/2025/07/08/mixcollage-08-jul-2025-05-10-pm-4445-2025-07-08-17-12-54.jpg" alt="Dairy" />
              <h5>Dairy Products</h5>
              <p>Ask about our pure and hygienic milk, butter, and cheese products.</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Contact;
