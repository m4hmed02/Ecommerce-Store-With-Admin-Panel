import { Link } from "react-router-dom"

const ProductsCard = (props) => {
  return (
    <div className='shadow-sm w-[45%] lg:w-[30%]  rounded-md p-2'>

      <div className="w-full aspect-square overflow-hidden rounded-md">
        <img
          className="w-full h-full object-cover"
          src={props.image}
          alt=""
        />
      </div>

      <div className="textContent text-wrap">
        <div className="title font-bold">
          {props.title}
        </div>

        <div className="price">
          {props.price}
        </div>
      </div>

    </div>
  )
}

export default ProductsCard
