import { Link } from "react-router-dom"

const ProductsCard = (props) => {
  return (
    <Link to={`/products/${props.id}`} className="text-black w-[45%] lg:w-[30%] flex text-decoration-none">
      <div className='shadow-sm  rounded-md p-2'>

        <div className="w-full aspect-square overflow-hidden rounded-md">
          <img
            className="w-full h-full object-cover"
            src={props.image}
            alt=""
          />
        </div>

        <div className="textContent text-wrap">
          <div className="title font-semibold sm:font-bold">
            {props.title}
          </div>

          <div className="price text-sm sm:text-lg">
            {props.price}
          </div>
        </div>

      </div>
    </Link>
  )
}

export default ProductsCard
