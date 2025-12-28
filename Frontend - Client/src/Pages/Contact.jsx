import phone from '../assets/phone.svg';
import message from '../assets/message.svg';
import Footer from '../Components/Footer';
import Header from '../Components/Header';

const Contact = () => {


  return (
    <div>
      <Header />

      <main className="w-[80%] mx-auto my-10 px-4 md:px-0">

        {/* Breadcrumb */}
        <div className="flex gap-2 text-gray-500 text-sm mb-4">
          <span>Home</span>
          <span>/</span>
          <span className="text-gray-900 font-medium">Contact</span>
        </div>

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
                  className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Your Email"
                  className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Your Phone"
                  className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none"
                />
              </div>

              <textarea
                placeholder="Your Message"
                rows="6"
                className="p-3 bg-gray-100 border border-gray-200 rounded focus:outline-none w-full"
              ></textarea>

              {/* Send Button */}
              <div className="flex justify-center sm:justify-end mt-2">
                <button className="bg-[#f7444e] text-white px-6 py-2 rounded-md">
                  Send Message
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
