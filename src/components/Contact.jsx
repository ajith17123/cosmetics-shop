import '../assets/style/Contact.css';
import { Link } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Contact () {
    return (

<>

{/* {getintouchsection} */}

<section className='cont-sec py-5'>
   <div className='container'>
      <h2 className='contact-heading' data-aos="fade-down">Get In Touch</h2>
       <div className='row justify-content-center mb-5'>
           
          <div className='col-md-7 col-lg-6' data-aos="zoom-in" data-aos-delay="200">
             <div className='contact-card'>
                 <form>
                <div className='mb-4'>
                     <input type="text" className="form-control custom-input" placeholder="Your Name" required />
                </div>
                <div className='mb-4'>
                     <input type="email" className="form-control custom-input" placeholder="Your Email" required />
                </div>
                <div className='mb-4'>
                     <textarea className="form-control custom-input" rows="4" placeholder="Your Message" required></textarea>
                </div>
         <button type="submit" className='btn-submit w-100'>Send Message</button>
                 </form>
             </div>
          </div>

       </div>
   </div>
</section>

{/* {mapsection} */}

<section className='map-sec py-5'>
   <div className='container'>
     <div className='row mb-5'>
         
    <div className='col-12' data-aos="fade-up">
        <div className='map-container'>
            <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.495115206259!2d80.24255531482268!3d13.0674382907932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52661000000001%3A0xc341295e865f33f1!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1620456789012!5m2!1sen!2sin" 
            width="100%" height="400" allowFullScreen="" loading="lazy">
            </iframe>
        </div>
    </div>

     </div>
   </div>
</section>

{/* {contactcardsec} */}

<section className='contact-section py-5'>
    <div className='container'>
       
     <div className='row g-4 text-center'>

        <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="100">
        <a href="https://wa.me/918759856236" className='contact-info-card'>
          <i className="bi bi-whatsapp"></i>
        <h5>WhatsApp</h5>
        </a>
        </div>

        <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="200">
         <a href="https://instagram.com/glambeauty" className='contact-info-card'>
         <i className="bi bi-instagram"></i>
         <h5>Instagram</h5>
        </a>
        </div>
        
        <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="300">
         <a href="mailto:info@glambeauty.com" className='contact-info-card'>
         <i className="bi bi-envelope"></i>
         <h5>Email</h5>
         </a>
         </div>

        <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="400">
        <a href="tel:+9187598563254" className='contact-info-card'>
         <i className="bi bi-telephone-outbound"></i>
        <h5>Call Us</h5>
          </a>
        </div>

         </div>

    </div>
</section>

</>


    )
}

export default Contact;