import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useState, useEffect } from 'react'
import MessageCard from '../Components/MessageCard'

const Messages = () => {

  const [messages, setmessages] = useState([])

  useEffect(() => {

    let getMessage = async () => {
      let res = await fetch("http://localhost:3000/getMessages")

      let data = await res.json()
      setmessages(data)
    }
    getMessage()

  }, [])


  return (
    <div>
      <Header />
      <main className="mainContainer w-[80%] mx-auto flex flex-col gap-8 my-10">

        <section className="title flex items-center justify-center gap-2 text-4xl sm:text-5xl font-bold heading-font">
          <span className='text-[#f7444e]'>
            All
          </span>
          <span className='custom-red'>
            Messages
          </span>
        </section>

        <section className="flex gap-3 flex-wrap">

          {
            messages.map(message => {
              return <MessageCard
                key={message._id}
                name = {message.name}
                email = {message.email}
                phone = {message.phone}
                message = {message.message}
              />
            })
          }

        </section>

      </main>
      <Footer />
    </div>
  )
}

export default Messages
