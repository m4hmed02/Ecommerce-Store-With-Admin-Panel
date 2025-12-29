import phone from '../assets/phone.svg';
import message from '../assets/message.svg';
import Footer from '../Components/Footer';
import Header from '../Components/Header';
import { useState } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';

const Contact = () => {

  const [userFrom, setuserForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setuserForm({
      ...userFrom,
      [name]: value
    })

  }

  const handleSubmit = async () => {

    if (userFrom.name != "" || userFrom.email != "" || userFrom.phone != "" || userFrom.message != "") {

      console.log(userFrom)

      let res = await fetch("http://localhost:3000/userMessage", {
        "method": "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userFrom)
      })

      let messageSaved = await res.json()

      if (messageSaved.status) {

        toast.success('Message Sent!', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });

        
        userFrom.name = ""
        userFrom.email = ""
        userFrom.phone = ""
        userFrom.message = ""


      } else {
        toast.error('Unable To Send Message!', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });

      }

    } else {
      toast.error('All Fields Are Required!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }

  }


  return (
    <div>
      <Header />

      <main className="w-[80%] mx-auto my-10 px-4 md:px-0">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-5">

          {/* Left Card */}
          <div className="md:col-span-4">
            <div className="p-6 shadow rounded-lg bg-white flex flex-col gap-6">

              {/* Call Section */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 font-semibold">
                  <img src={phone} alt="Phone" />
                  <p className="m-0">Call To Us</p>
                </div>
                <p className="text-sm m-0">We are available 24/7, 7 days a week.</p>
                <p className="text-sm m-0">Phone: +8801611112222</p>
              </div>

              <hr className="border-gray-200" />

              {/* Email Section */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 font-semibold">
                  <img src={message} alt="Message" />
                  <p className="m-0">Write To Us</p>
                </div>
                <p className="text-sm m-0">Fill out our form and we will contact you within 24 hours.</p>
                <p className="text-sm m-0">Emails: customer@eshop.com</p>
                <p className="text-sm m-0">Emails: support@eshop.com</p>
              </div>

            </div>
          </div>

          {/* Right Card */}
          <div className="md:col-span-8">
            <div className="p-6 shadow rounded-lg bg-white flex flex-col gap-6">

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  name='name'
                  value={userFrom.name}
                  onChange={handleChange}
                  className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Your Email"
                  name='email'
                  value={userFrom.email}
                  onChange={handleChange}
                  className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Your Phone"
                  name='phone'
                  value={userFrom.phone}
                  onChange={handleChange}
                  className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none"
                />
              </div>

              <textarea
                placeholder="Your Message"
                rows="6"
                name='message'
                value={userFrom.message}
                onChange={handleChange}
                className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none w-full"
              ></textarea>

              {/* Send Button */}
              <div className="flex justify-center sm:justify-end mt-2">
                <button onClick={handleSubmit} className="bg-[#f7444e] text-white px-6 py-2 rounded-md cursor-pointer">
                  Send Message
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>

      <Footer />


      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </div>
  );
};

export default Contact;
