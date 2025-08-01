import image1 from '../../assets/images/offer-section.png'
import image2 from '../../assets/images/web.jpg'
export default function HeroSection() {

const images = [
    {"image": image1,},
    {    "image": image2,},
]
  return (
   <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    {images.map((images,index)=> <div key={index} className="carousel-item active">
      <img src={images.image} className="d-block imageSlider " alt="..."/>
    </div>)}
    
    
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
  )
}
