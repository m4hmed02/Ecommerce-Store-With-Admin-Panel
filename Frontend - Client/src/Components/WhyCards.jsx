

const WhyCards = (props) => {
    return (
        <div className='bg-[#002c3e] lg:w-[30%] text-white text-center flex flex-col items-center justify-between gap-2 p-5 rounded-md'>

            <div className="flex justify-center items-start">
                <img className='w-25 invert' src={props.icons} alt="" />
            </div>

            <div className="title font-bold text-[md]">
                {props.name}
            </div>

            <div className="disc fw-light">
                {props.disc}
            </div>

        </div>
    )
}

export default WhyCards
