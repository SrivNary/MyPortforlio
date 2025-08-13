"use client"
import React from "react";

export default function Homepage() {
  return (
    <div className="flex flex-row gap-2">
      <nav class="bg-white border-gray-200 dark:bg-gray-900">
        <div class="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4 gap-2">
          <a
            href=""
            class="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="src\assets\logo.png"
              class="h-8"
              alt="Flowbite Logo"
            />
            <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              Yuri
            </span>
          </a>
        </div>
      </nav>
      <nav class="bg-gray-50 dark:bg-gray-700">
        <div class="max-w-screen-xl px-4 py-3 mx-auto">
          <div class="flex items-center justify-center">
            <ul class="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
              <li>
                <a
                  href="#"
                  class="text-xl text-gray-900 dark:text-white hover:underline"
                  aria-current="page"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-xl text-gray-900 dark:text-white hover:underline"
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-xl text-gray-900 dark:text-white hover:underline"
                >
                  Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-xl text-gray-900 dark:text-white hover:underline"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
