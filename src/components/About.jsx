import '../assets/style/About.css';
import { Link } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import video1 from '../assets/videos/vidab.mp4';
import video2 from '../assets/videos/vidab2.mp4';


function About () {
    return (

    <>
    
    <section className='about-sec1 py-5'>
        <div className='container'>
          <div className='row align-items-center'>
            <div className='col-md-6 mb-4' data-aos="fade-right">
              <div className='video-container'>
                <video autoPlay loop muted playsInline className='w-100 about-video'>
                  <source src={video1} type="video/mp4" />
                </video>
              </div>
            </div>
            <div className='col-md-6 ' data-aos="fade-left">
              <h2 className='about-heading'>GLIDE PEPTIDE SERUM LIPSTICK</h2>
              <p className='about-para'>
                                Experience the Future of Lip Care: Own the moment effortlessly. Meet SUGAR Glide Peptide Serum Lipstick, 
                                the serum-infused matte that gives you rich, saturated colour with feather-light comfort. 
                                Infused with a skin-loving blend of Peptides, Hyaluronic Acid, Squalane, Bakuchiol, and Jojoba Oil, 
                                it cocoons your lips in deep hydration while providing an intense pigment payoff.
              </p>
              <p className='about-para'>
                                This isn't just a lipstick; it’s skincare for your lips. Whether you're heading to a boardroom 
                                meeting or a sunset dinner, the long-wear formula ensures your lips stay moisturized, 
                                plump, and vibrant from the first swipe to the last meeting of the day.
               </p>
            </div>
          </div>
        </div>
      </section>

      <section className='about-sec2 py-5'>
        <div className='container'>
          <div className='row align-items-center'>
            <div className='col-md-6' data-aos="zoom-in-right">
              <h2 className='about-heading'>AIRY, CLOUD-MATTE FINISH</h2>
              <p className='about-para'>
                                Revolutionary Soft-Powder Technology: Our unique formula features soft powder pigments 
                                that hug your lips for an airy, cloud-matte finish that won't tug, crack, or dry out. 
                                The result is 8+ hours of comfortable wear with a high-definition colour 
                                that stays true to its shade, giving you that camera-ready look instantly.
               </p>
                            <p className='about-para'>
                                Designed for the modern woman on the move, this transfer-proof and smudge-resistant 
                                lipstick feels as light as a whisper but looks as bold as your ambition. The sophisticated 
                                SUGAR Monogram adds a touch of elegance to your vanity, making it the 
                                ultimate accessory for every makeup lover.
                </p>
            </div>
            <div className='col-md-6 mb-4' data-aos="zoom-in-left">
              <div className='video-container'>
                <video autoPlay loop muted playsInline className='w-100 about-video'>
                  <source src={video2} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>
    
    </>    

    )
}

export default About;