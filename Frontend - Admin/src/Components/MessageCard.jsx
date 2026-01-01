import React from 'react'

const MessageCard = (props) => {
    return (
        <div className=' flex flex-col w-full sm:w-fit sm:flex-row gap-2 shadow-md rounded-lg justify-center items-center p-5'>

            <div className="image w-fit">
                <img src="/profile.svg" alt="" />
            </div>

            <div className="content w-full flex flex-col gap-1">

                <div className="UserName">
                    Name : {props.name}
                </div>

                <div className="email">
                    Email : {props.email}
                </div>
                <div className="phone">
                    Phone : {props.phone}
                </div>
                <div className="message">
                    Message : {props.message}
                </div>
                
            </div>

        </div>
    )
}

export default MessageCard
