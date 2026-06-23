import { Link } from "react-router-dom";

import logo from "../assets/logo.png";
import { FaFacebook, FaInstagram, FaLinkedin,  } from "react-icons/fa";

import { IoLogoWhatsapp } from "react-icons/io";

const Footer = () => {
  return (
   <footer className="bg-gray-900 text-gray-200 py-10">
    <div className="max-w-7xl mx-auto px-4 md:flex md:justify-between">
        {/* info */}
        <div className="mb-6 md:mb-0">
            <Link to='/'>
            <img src={logo} alt="" className="w-[50px] rounded-full" />
            
            </Link>
           <p className="mt-2 text-sm">Powering Your World with the Best in Electronics</p>
            <p className="mt-2 text-sm">New Delhi Sarojni Nagar 110023</p>
             <p className=" text-sm">Email : aliajmer701@gmail.com</p>
              <p className="text-sm">Phone: +91 7065577815</p>

        </div>

        <div className="mb-6 md:mb-0 ">
        <h3 className="text-xl font-semibold"> Customer Servisce</h3>
        <ul className="mt-2 text-sm space-y-2">
          <li> Contact Us</li>
          <li>Shipping & Returns</li>
          <li>FAQs</li>
          <li>Order Tracking</li>
          <li>Size Guide</li>

        </ul>
        </div>

        <div className="mb-6 md:mb-0">
          <h3 className="text-xl font-semibold">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="https://www.facebook.com/profile.php?id=100089248850782">
            <FaFacebook/>
            </a>
            <a href="https://www.instagram.com/ajmerali997/?hl=en">
            <FaInstagram/>
            </a>
            <a href="https://www.linkedin.com/in/ajmer-ali-52774b251/">
            <FaLinkedin/>
            </a>
            <a href="https://wa.me/7065577815">
           <IoLogoWhatsapp/>
            </a>
          </div>

        </div>

        <div>
          <h3 className="text-xl font-semibold">Stay in the Loop</h3>
          <p className="mt-2 text-sm">Subscribe to get special offers, free give and more</p>
          <form action="" className="mt-4 flex">
            <input type="email"
            placeholder="your email address"
            className="w-full p-2 rounded-1-md bg-white rounded-l-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-600">
            
            </input>
            <button type="submit" className="bg-pink-600 text-white px-4 rounded-r-md hover:bg-red-700">Subscribe</button>

          </form>
        </div>
    </div>

    <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm">
      <p>&copy;{new Date().getFullYear()} <span className="text-pink-600">EKart</span> . All right reserved </p>

    </div>

   </footer>
  )
}

export default Footer