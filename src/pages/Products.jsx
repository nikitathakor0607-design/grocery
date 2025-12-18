import "../styles/Products.css";

const products = [
  {
    name: "Basmati Rice",
    price: "₹120 / kg",
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31c"
  },
  {
    name: "Whole Wheat",
    price: "₹60 / kg",
    img: "https://st2.depositphotos.com/3075729/9627/i/450/depositphotos_96273398-stock-photo-uncooked-whole-spelt-grain-in.jpg"
  },
  {
    name: "Fresh Milk",
    price: "₹55 / liter",
    img: "https://media.newindianexpress.com/TNIE%2Fimport%2F2020%2F12%2F13%2Foriginal%2Famul-pti-781x441.jpg?w=480&auto=format%2Ccompress&fit=max"
  },
  {
    name: "Amul Pure Ghee",
    price: "₹700 / liter",
    img: "https://5.imimg.com/data5/SELLER/Default/2021/1/SL/NH/ZB/118764700/amul-ghee.jpg"
  },
  {
    name: "Red Apples",
    price: "₹150 / kg",
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
  },
  {
    name: "Fresh Bananas",
    price: "₹50 / dozen",
    img: "https://images.pexels.com/photos/30893285/pexels-photo-30893285/free-photo-of-fresh-yellow-bananas-on-display-at-market.jpeg"
  },
  {
    name: "Organic Tomatoes",
    price: "₹40 / kg",
    img: "https://img.freepik.com/free-photo/colorful-shiny-fresh-vegetables-tomatoes-shelf-supermarket-grocery-store_627829-8294.jpg?semt=ais_hybrid&w=740&q=80"
  },
  {
    name: "Potatoes",
    price: "₹30 / kg",
    img: "https://images.apollo247.in/pd-cms/cms/2025-05/AdobeStock_1291706602_Preview.webp?tr=q-80,f-webp,w-400,dpr-2.5,c-at_max%201000w"
  },
  {
    name: "Onions",
    price: "₹35 / kg",
    img: "https://cpimg.tistatic.com/7426678/b/1/fresh-red-onion.jpg"
  },
  {
    name: "Cooking Oil",
    price: "₹180 / liter",
    img: "https://standardcoldpressedoil.com/wp-content/uploads/2025/02/cold-pressed-safflower-oil-1-litre-cooking.webp"
  },
  {
    name: "Sugar",
    price: "₹50 / kg",
    img: "https://media.istockphoto.com/id/643271764/photo/sugar-in-a-bag-and-spoon.jpg?s=612x612&w=0&k=20&c=U4d8vtmc3hAHLnYH8FTdSClR8_-BCE6VcgIf7Z6_p-o="
  },
  {
    name: "Chilli Powder",
    price: "₹400 / kg",
    img: "https://www.pentastar.in/wp-content/uploads/2024/02/red-chilli-powder-min.jpg"
  }
];

function Products() {
  return (
    <>
      {/* Banner */}
      <div className="products-banner">
        <div className="products-banner-content">
          <h1>Our Grocery Products</h1>
          <p>
            Fresh, organic, and affordable grocery items for your daily needs
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="container products-info">
        <p>
          At Fresh Grocery Store, we carefully select each product to ensure
          top quality and freshness. Our groceries are sourced directly from
          farmers and trusted suppliers, maintaining hygiene and nutritional
          value.
        </p>
      </div>

      {/* Products */}
      <div className="container products">
        <div className="row">
          {products.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="product-card">
                <img src={item.img} alt={item.name} />
                <div className="product-body">
                  <h5>{item.name}</h5>
                  <p className="price">{item.price}</p>
                  <p className="desc">
                    Premium quality {item.name} sourced directly from farms
                    ensuring freshness and great taste.
                  </p>
                  <button className="btn btn-success w-100">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;
