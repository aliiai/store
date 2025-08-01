import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { ProductsContext } from '../../context/ProductsContext';

export default function ProductsSlider() {

const {Products} = useContext(ProductsContext)
  return (
<div className='col-12 container ContainerProductsSlider'>
    <h1 className='my-5'>Our Products</h1>
     <Swiper
        slidesPerView={4}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >

       {Products.map((product) => (
  <SwiperSlide key={product.id}>
    <div className="card" style={{ width: '18rem' }}>
      <img src={product.image} className="card-img-top" height="300" alt={product.title} />
      <div className="card-body">
        <h5 className="card-title">{product.title}</h5>
        {/* <p className="card-text">{product.description}</p> */}
        <p className="card-text">Price : {product.price}</p>
<Link to={`products/${product.id}`}>
        <button className='btn btn-primary'> Read More</button>

</Link>    
  </div>
    </div>
  </SwiperSlide>
))}

      </Swiper>

</div>

  )
}
