import React from 'react'

const OrderCard = (props) => {
    { console.log(props.product, props.order) }
    
    return (
        <div className='w-full flex flex-col sm:flex-row gap-2 shadow-md rounded-sm justify-center items-center p-5 '>

            <div className="image w-[60%] sm:w-[25%]">
                <img src={props.product?.thumbnail} alt="" />
            </div>

            <div className="content w-[75%] flex flex-col gap-1 wrap-break-word">

                <div className="productTitle">
                    <span className='font-semibold'>Product : </span> 
                    <span>{props.product?.title}</span>
                </div>
                
                <div className="name">
                     <span className='font-semibold'>Name : </span> 
                    {props.order.name}
                </div>

                <div className="email">
                     <span className='font-semibold'>Email : </span> 
                    {props.order.email}
                </div>

                <div className="address">
                     <span className='font-semibold'>Address : </span> 
                    {props.order.address}
                </div>

                <div className="phone">
                     <span className='font-semibold'>Phone : </span> 
                    {props.order.phone}
                </div>

                <div className="qty">
                     <span className='font-semibold'>Quantity : </span> 
                    {props.order.qty}
                </div>

            </div>

        </div>
    )
}

export default OrderCard
