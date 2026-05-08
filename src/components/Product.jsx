import '../assets/style/Product.css';
import { Link } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import s1 from '../assets/images/products/s1.jpg';
import s2 from '../assets/images/products/s2.jpg';
import s3 from '../assets/images/products/s3.jpg';
import s4 from '../assets/images/products/s4.jpg';
import s5 from '../assets/images/products/s5.jpg';
import s6 from '../assets/images/products/s6.jpg';
import s7 from '../assets/images/products/s7.jpg';
import s8 from '../assets/images/products/s8.jpg';
import s9 from '../assets/images/products/s9.jpg';
import s10 from '../assets/images/products/s10.jpg';
import s11 from '../assets/images/products/s11.jpg';
import s12 from '../assets/images/products/s12.jpg';
import pa1 from '../assets/images/products/pa1.jpg';
import pa2 from '../assets/images/products/pa2.jpg';
import pa3 from '../assets/images/products/pa3.jpg';


function Product () {

const prod1 = [

    {id: 1, name: "Glide Peptide Pumping Gloss Stick", oldprice: "899.00", newprice: "699.00", img: s1},
    {id: 2, name: "Glide Peptide Serum Lipstick", oldprice: "699.00", newprice: "499.00", img: s2},
    {id: 3, name: "Partner In Shine Transferproof Lip Gloss", oldprice: "749.00", newprice: "699.00", img: s3},
    {id: 4, name: "Cloud Nine Niacinamide Glow Blush", oldprice: "639.00", newprice: "599.00", img: s4}

]

const prod2 = [

    {id: 1, name: "Vineeta's Favourite Makeup Kit", oldprice: "3094.00", newprice: "2999.00", img: s5},
    {id: 2, name: "Mothers Day Special Kit", oldprice: "1999.00", newprice: "999.00", img: s6},
    {id: 3, name: "Summer Edition Makeup Kit", oldprice: "2499.00", newprice: "1299.00", img: s7},
    {id: 4, name: "Fierce And Fabulous Beauty Kit", oldprice: "3499.00", newprice: "1599.00", img: s8}

]

const prod3 = [

    {id: 1, name: "Set Of 5 ultrstay Transferproof Lipstick", oldprice: "1145.00", newprice: "799.00", img: s9},
    {id: 2, name: "Set Of 3 ultrstay Transferproof Lipstick", oldprice: "607.00", newprice: "499.00", img: s10},
    {id: 3, name: "Nourishing LipBalm Set Of 3", oldprice: "447.00", newprice: "399.00", img: s11},
    {id: 4, name: "Set Of 5 Transferproof Lipstick + Lipstick Holder", oldprice: "1435.00", newprice: "999.00", img: s12}

]


    return (

    <>

    {/* {headingsection} */}
    
    <div className='header'>
       <h1 className='head-title' data-aos="fade-up">Our Best Products</h1>
    </div>

    {/* {carouselsection} */}

    <section className='carousel-sec py-5' data-aos="fade">
     <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={pa1} className="d-block w-100" alt="cosmetics" />
        </div>
        <div className="carousel-item">
          <img src={pa2} className="d-block w-100" alt="cosmetics"/>
        </div>
        <div className="carousel-item">
          <img src={pa3} className="d-block w-100" alt="cosmetics"/>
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

    {/* {productsection1} */}

    <section className='prod-sec1 py-5'>
        <h2 className='sec-title' data-aos="fade-right">New Launches</h2>
      <div className='container'>
         
         <div className='row g-4'>
            
        {prod1.map((item) => (
            <div className='col-md-3 col-12' key={item.id} data-aos="fade-up">
               <div className='card'>
                <div className='card-img'>
                   <img src={item.img} className='img-fluid prod-img' alt={item.name} />
                </div>
                <div className='card-body'>
                   <h5 className='card-title'>{item.name}</h5>
                   <div className='price-tag'>
                      <span className='old-price'><i className="bi bi-currency-rupee"></i>{item.oldprice}</span>
                      <span className='new-price'><i className="bi bi-currency-rupee"></i>{item.newprice}</span>
                   </div>
                </div>
                <button className='btn-prd'>Buy Now</button>
                </div>       
            </div>
        ))}

         </div>

      </div>
      
    </section>
    
{/* {productsection2} */}

     <section className='prod-sec2 py-5'>
        <h2 className='sec-title' data-aos="fade-left">Elite Edition</h2>
      <div className='container'>
         
         <div className='row g-4'>
            
        {prod2.map((item) => (
            <div className='col-md-3 col-12' key={item.id} data-aos="flip-left">
               <div className='card'>
                <div className='card-img'>
                   <img src={item.img} className='img-fluid prod-img' alt={item.name} />
                </div>
                <div className='card-body'>
                   <h5 className='card-title'>{item.name}</h5>
                   <div className='price-tag'>
                      <span className='old-price'><i className="bi bi-currency-rupee"></i>{item.oldprice}</span>
                      <span className='new-price'><i className="bi bi-currency-rupee"></i>{item.newprice}</span>
                   </div>
                </div>
                <button className='btn-prd'>Buy Now</button>
                </div>       
            </div>
        ))}

         </div>

      </div>
      
    </section>

    {/* {productsection3} */}

 <section className='prod-sec3 py-5'>
        <h2 className='sec-title' data-aos="zoom-in">Combo Collection</h2>
      <div className='container'>
         
         <div className='row g-4'>
            
        {prod3.map((item) => (
            <div className='col-md-3 col-12' key={item.id} data-aos="fade-up">
               <div className='card'>
                <div className='card-img'>
                   <img src={item.img} className='img-fluid prod-img' alt={item.name} />
                </div>
                <div className='card-body'>
                   <h5 className='card-title'>{item.name}</h5>
                   <div className='price-tag'>
                      <span className='old-price'><i className="bi bi-currency-rupee"></i>{item.oldprice}</span>
                      <span className='new-price'><i className="bi bi-currency-rupee"></i>{item.newprice}</span>
                   </div>
                </div>
                <button className='btn-prd'>Buy Now</button>
                </div>       
            </div>
        ))}

         </div>

      </div>
      
    </section>



    </>    

    )
}

export default Product;