import React from 'react'
import { MdOutlineMailOutline } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebookF, FaGithub } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
export default function ContactPage() {
  return (
    <div>
      <div className='flex flex-col mt-20 items-center justify-center px-10 py-10'>
            <img src="src\assets\pic.jpg" alt="picture" 
        className="w-32 h-36 rounded-full mt-10"
        />
        <h1 className='flex items-center gap-2'>
            <MdOutlineMailOutline />
            srivnary6@gmail.com
        </h1>
        <h2 className='flex items-center gap-2'>
            <IoCallOutline />
            +097 8000 244
        </h2>
        <h2 className='flex items-center gap-2'>
            <CiLocationOn />
            Phnom Penh, Cambodia
        </h2>
      </div>
      <div class="flex flex-row mt-20 ">
          <div class="flex mt-4 sm:justify-center sm:mt-0">
              <a href="#" class="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                  <FaFacebookF />
                  <span class="sr-only">Facebook page</span>
              </a>
              
              <a href="#" class="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-5">
                  <FaTwitter />
                  <span class="sr-only">Twitter</span>
              </a>
              <a href="#" class="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-5">
                  <FaGithub />
                  <span class="sr-only">GitHub account</span>
              </a>
          </div>
      </div>
    </div>
  )
}
