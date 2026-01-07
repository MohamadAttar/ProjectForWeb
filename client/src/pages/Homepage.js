import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import '../styles/index.css';

const Homepage = () => {
  const [products] = useState([
    { id: 'shoes1', name: 'Nike Sports Shoes', price: 100.99, image: '/image/shoes1.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 5 },
    { id: 'shoes2', name: 'Nike Running Shoes', price: 200.99, image: '/image/shoes2.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 4.5 },
    { id: 'shoes3', name: 'Nike Sneakers', price: 175.99, image: '/image/shoes3.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 3.5 },
    { id: 'shoes4', name: 'Nike Walking Shoes', price: 120.99, image: '/image/shoes4.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 4 },
    { id: 'shoes5', name: 'Nike Training Shoes', price: 150.99, image: '/image/shoes5.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 5 },
    { id: 'shoes6', name: 'Nike Basketball Shoes', price: 220.99, image: '/image/shoes6.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 4.5 },
    { id: 'shoes7', name: 'Nike Casual Shoes', price: 110.99, image: '/image/shoes.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 3 },
    { id: 'shoes8', name: 'Nike Running Shoes', price: 150.99, image: '/image/shoes7.png', description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', rating: 4.5 },
  ]);

  const [selectedImage, setSelectedImage] = useState('/image/red_shoes1.png');

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const handleAddToCart = () => {
    // Cart count will be updated via Navbar's useEffect
  };

  const handleAddToFavorites = () => {
    // Favorites count will be updated via Navbar's useEffect
  };

  return (
    <>
      <section>
        <Navbar />

        <div className="main" id="Home">
          <div className="main_content">
            <div className="main_text">
              <h1>NIKE<br /><span>Collection</span></h1>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has 
                been the industry's standard dummy text ever since the 1500s, when an unknown printer took 
                a galley of type and scrambled it to make a type specimen book. It has survived not only 
                five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
              </p>
            </div>
            <div className="main_image">
              <img src="/image/shoes.png" alt="Nike Shoes" />
            </div>
          </div>
          <div className="social_icon">
            <i className="fa-brands fa-facebook-f"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-linkedin-in"></i>
          </div>
        </div>
      </section>

      {/* Products */}
      <div className="products" id="Products">
        <h1>Products</h1>
        <div className="box">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onAddToFavorites={handleAddToFavorites}
            />
          ))}
        </div>
      </div>

      {/* About */}
      <div className="about" id="About">
        <h1><span>About</span></h1>
        <div className="about_main">
          <div className="about_image">
            <div className="about_small_image">
              <img src="/image/red_shoes1.png" alt="Red Shoes 1" onClick={() => handleImageClick('/image/red_shoes1.png')} />
              <img src="/image/red_shoes2.png" alt="Red Shoes 2" onClick={() => handleImageClick('/image/red_shoes2.png')} />
              <img src="/image/red_shoes3.png" alt="Red Shoes 3" onClick={() => handleImageClick('/image/red_shoes3.png')} />
              <img src="/image/red_shoes4.png" alt="Red Shoes 4" onClick={() => handleImageClick('/image/red_shoes4.png')} />
            </div>
            <div className="image_contaner">
              <img src={selectedImage} alt="Selected Shoe" id="imagebox" />
            </div>
          </div>
          <div className="about_text">
            <p>
              Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical 
              Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at 
              Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a 
              Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the 
              undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" 
              (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, 
              very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes 
              from a line in section 1.10.32. The standard chunk of Lorem Ipsum used since the 1500s is reproduced below 
              for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also 
              reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.
            </p>
          </div>
        </div>
        <a href="#Products" className="about_btn">Shop Now</a>
      </div>

      {/* Review */}
      <div className="review" id="Review">
        <h1>Customer's<span>review</span></h1>
        <div className="review_box">
          <div className="review_card">
            <div className="card_top">
              <div className="profile">
                <div className="profile_image">
                  <img src="/image/girl_dp1.jpg" alt="Ranidi Lochana" />
                </div>
                <div className="name">
                  <strong>Ranidi Lochana</strong>
                  <div className="like">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="comment">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum 
                architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa 
                repellat numquam atque dolores!
              </p>
            </div>
          </div>
          <div className="review_card">
            <div className="card_top">
              <div className="profile">
                <div className="profile_image">
                  <img src="/image/man_dp1.jpg" alt="Sayuru Tharanga" />
                </div>
                <div className="name">
                  <strong>Sayuru Tharanga</strong>
                  <div className="like">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                    <i className="fa-regular fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="comment">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum 
                architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa 
                repellat numquam atque dolores!
              </p>
            </div>
          </div>
          <div className="review_card">
            <div className="card_top">
              <div className="profile">
                <div className="profile_image">
                  <img src="/image/man_dp2.jpg" alt="Senuda Dilwan" />
                </div>
                <div className="name">
                  <strong>Senuda Dilwan</strong>
                  <div className="like">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                    <i className="fa-regular fa-star"></i>
                    <i className="fa-regular fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="comment">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum 
                architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa 
                repellat numquam atque dolores!
              </p>
            </div>
          </div>
        </div>
        <div className="review_box">
          <div className="review_card">
            <div className="card_top">
              <div className="profile">
                <div className="profile_image">
                  <img src="/image/gir_dp3.jpg" alt="Kaveesha Vidurangi" />
                </div>
                <div className="name">
                  <strong>Kaveesha Vidurangi</strong>
                  <div className="like">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                    <i className="fa-regular fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="comment">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum 
                architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa 
                repellat numquam atque dolores!
              </p>
            </div>
          </div>
          <div className="review_card">
            <div className="card_top">
              <div className="profile">
                <div className="profile_image">
                  <img src="/image/gir_dp2.jpg" alt="John Deo" />
                </div>
                <div className="name">
                  <strong>John Deo</strong>
                  <div className="like">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="comment">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum 
                architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa 
                repellat numquam atque dolores!
              </p>
            </div>
          </div>
          <div className="review_card">
            <div className="card_top">
              <div className="profile">
                <div className="profile_image">
                  <img src="/image/man_dp3.jpg" alt="Charith Aruna" />
                </div>
                <div className="name">
                  <strong>Charith Aruna</strong>
                  <div className="like">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="comment">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum 
                architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa 
                repellat numquam atque dolores!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="services" id="Servises">
        <h1>our<span>services</span></h1>
        <div className="services_cards">
          <div className="services_box">
            <i className="fa-solid fa-truck-fast"></i>
            <h3>Fast Delivery</h3>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </p>
          </div>
          <div className="services_box">
            <i className="fa-solid fa-rotate-left"></i>
            <h3>10 Days Replacement</h3>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </p>
          </div>
          <div className="services_box">
            <i className="fa-solid fa-headset"></i>
            <h3>24 x 7 Support</h3>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Homepage;

