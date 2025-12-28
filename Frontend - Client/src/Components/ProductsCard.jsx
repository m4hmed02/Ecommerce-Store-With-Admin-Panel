import { Link } from "react-router-dom"

const ProductsCard = (props) => {
  return (
    <Link to={`/products/${props.id}`} className="text-black text-decoration-none">
      <div className='shadow-sm w-full rounded-md p-2'>

        <img src={props.image} alt="" />

        <div className="textContent text-wrap">
          <div className="title font-bold">
            {props.title}
          </div>

          <div className="price">
            {props.price}
          </div>
        </div>

      </div>
    </Link>
  )
}

export default ProductsCard
