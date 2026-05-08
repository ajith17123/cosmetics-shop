import '../assets/style/Home.css';
import { Link } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import ca1 from '../assets/images/c1.jpg';
import ca2 from '../assets/images/c2.jpg';
import ca3 from '../assets/images/c3.jpg';
import ca4 from '../assets/images/c4.jpg';
import ca5 from '../assets/images/c5.jpg';
import v1 from '../assets/videos/cvideo.mp4';
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import p5 from '../assets/images/p5.jpg';
import p6 from '../assets/images/p6.jpg';
import p7 from '../assets/images/p7.jpg';
import p8 from '../assets/images/p8.jpg';


function Home () {

 const prod1 = [

{id: 1, img: p1, name: "Main Character Trio", oldprice: "1049.00", newprice: "799.00", off: "24%"},
{id: 2, img: p2, name: "Nourishing Lip Balm Set-3", oldprice: "447.00", newprice: "399.00", off: "11%"},
{id: 3, img: p3, name: "Sugar Pop Lip Love Combo", oldprice: "570.00", newprice: "406.00", off: "15%"},
{id: 4, img: p4, name: "Minimal Makeup Combo", oldprice: "670.00", newprice: "599.00", off: "12%"}

 ]

 const prod2 = [

{id: 1, img: p5, name: "Ace Of Face Foundation Stick", oldprice: "1299.00", newprice: "1099.00", off: "24%"},
{id: 2, img: p6, name: "Matte As Hell Crayon Lipstick", oldprice: "1099.00", newprice: "899.00", off: "11%"},
{id: 3, img: p7, name: "Tan Ban 4% Niacinamide Sunscreen", oldprice: "648.00", newprice: "449.00", off: "15%"},
{id: 4, img: p8, name: "Matte Attack Transferproof Lipstick", oldprice: "899.00", newprice: "749.00", off: "12%"}

 ]

    return (

    <>
    
 {/* {herosection}    */}

<section className='hero-sec1'>
 <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={ca1} className="d-block w-100" alt="cosmetics" />
    </div>
    <div className="carousel-item">
      <img src={ca2} className="d-block w-100" alt="cosmetics"/>
    </div>
    <div className="carousel-item">
      <img src={ca3} className="d-block w-100" alt="cosmetics"/>
    </div>
    <div className="carousel-item">
      <img src={ca4} className="d-block w-100" alt="cosmetics"/>
    </div>
    <div className="carousel-item">
      <img src={ca5} className="d-block w-100" alt="cosmetics"/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
</section>

{/* {herosection-video} */}

<section className='hero-sec2' data-aos="fade-up">
   <div className='container'>
      <div className='row'>
          
    <div className='col-12'>
        <div className='vid-hero'>
        <video src={v1} className='vid-sec-hero' controls muted autoPlay loop ></video>
        </div>
    </div>

      </div>
   </div>
</section>

{/* {Product section-combo} */}

<section className='prod-sec1 py-5'>
   <div className='container'>
      <h2 className='sec-title'>Trending Combos</h2>
      <div className='row g-4'>
          
  {prod1.map((item)=> (
    <div className='col-md-3 col-12' key={item.id} data-aos="fade-up" data-aos-delay="200" >
       <div className='card pro-card'>
           <p className='offer-c'>{item.off} off</p>
           <div className='card-img'>
               <img src={item.img} alt={item.name} className='img-fluid prod-img' />
           </div>
            <div className='card-body'>
              <h5 className='card-title'>{item.name}</h5>
              <div className='card-price'>
                <span className='price-tag'><i class="bi bi-currency-rupee"></i>{item.oldprice}</span>
                <span className='price-tag2'><i class="bi bi-currency-rupee"></i>{item.newprice}</span>
              </div>
              <button className='btn-prod'>Buy Now</button>
            </div>
       </div>
    </div>
  ))}      

      </div>
   </div>
</section>

{/* {Product section-bestsellers} */}

<section className='prod-sec2 py-5'>
   <div className='container'>
      <h2 className='sec-title'>Best Sellers</h2>
      <div className='row g-4'>
          
  {prod2.map((item)=> (
    <div className='col-md-3 col-12' key={item.id} data-aos="fade-up" data-aos-delay="200">
       <div className='card pro-card'>
           <p className='offer-c'>{item.off} off</p>
           <div className='card-img'>
               <img src={item.img} alt={item.name} className='img-fluid prod-img' />
           </div>
            <div className='card-body'>
              <h5 className='card-title'>{item.name}</h5>
              <div className='card-price'>
                <span className='price-tag'><i className="bi bi-currency-rupee"></i>{item.oldprice}</span>
                <span className='price-tag2'><i className="bi bi-currency-rupee"></i>{item.newprice}</span>
              </div>
              <button className='btn-prod'>Buy Now</button>
            </div>
       </div>
    </div>
  ))}      

      </div>
   </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
   <div className='container'>
    <h2 className='sec-title'>Who We Are</h2>
      <div className='row'>
         
    <div className='col-12' data-aos="zoom-in">
       <div className='about-text'>
          <p className='about-para'>
           
           At Glam Beauty, we believe that beauty is not just about looking good, it's about feeling confident and radiant in your own skin. Since our journey began, we have been dedicated to bringing you the finest, 100% authentic cosmetic and skincare products from around the world. Whether you are looking for that perfect everyday glow or a bold professional makeover, our curated collections are designed to celebrate every unique style. Your beauty is our passion, and excellence is our promise.

          </p>
       </div>
    </div>
      
     <Link className='button-ab' to="/about"><button type='button' className='but-about'>Read More About Us</button></Link>

      </div>
   </div>
</section>

{/* {statsection} */}

<section className='stat-sec py-5'>
    <div className='container'>
        <div className='row text-center g-4'>
            
            <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="200">
                <div className='stat-box'>
                    <i className="bi bi-emoji-smile"></i>
                    <h3 className='stat-count'>50K+</h3>
                    <p className='stat-text'>Happy Clients</p>
                </div>
            </div>

            <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="400">
                <div className='stat-box'>
                    <i className="bi bi-box-seam"></i>
                    <h3 className='stat-count'>200+</h3>
                    <p className='stat-text'>Premium Brands</p>
                </div>
            </div>

            <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="600">
                <div className='stat-box'>
                    <i className="bi bi-truck"></i>
                    <h3 className='stat-count'>1M+</h3>
                    <p className='stat-text'>Products Delivered</p>
                </div>
            </div>

            <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="800">
                <div className='stat-box'>
                    <i className="bi bi-award"></i>
                    <h3 className='stat-count'>15+</h3>
                    <p className='stat-text'>Beauty Awards</p>
                </div>
            </div>

        </div>
    </div>
</section>
    
    </>    

    )
}

export default Home;