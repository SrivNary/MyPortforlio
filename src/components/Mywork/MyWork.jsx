"use client";
import React from "react";
import { MdArrowOutward } from "react-icons/md";
export default function MyWorkPage() {
  return (
    <div className="mt-10">
      <p className="text-center">Project</p>
      <h1 className="text-3xl text-center font-medium">My Last Work</h1>
      <div className="flex flex-row items-center justify-center gap-2 m-auto mt-10">
        <div class="w-1/4 p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Movie
            </h5>
          </a>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            Personal Project
          </p>
          <h3>08-12-2022</h3>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            using React and Flobite
          </p>
          <a
            href="https://github.com/"
            class="inline-flex font-medium items-center text-blue-600 hover:underline"
          >
            View Project
            <MdArrowOutward />
          </a>
        </div>
        <div class="w-1/4 p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Portforlio
            </h5>
          </a>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            Teamate
          </p>
          <h3>08-19-2024</h3>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            using React and Flobite
          </p>
          <a
            href="https://showcase-flax.vercel.app/"
            class="inline-flex font-medium items-center text-blue-600 hover:underline"
          >
            View Project
            <MdArrowOutward />
          </a>
        </div>
      </div>
      <p className="text-center">Education</p>
      <h1 className="text-3xl text-center font-medium">My Last Education</h1>
      <div className="flex flex-row items-center justify-center gap-2 m-auto mt-10">
        <div class="w-1/4 p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Full Stack
            </h5>
          </a>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            Institute of Science and Technology Advanced Development
          </p>
          <h3>08-28-2022</h3>
          
        </div>
        <div class="w-1/4 p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Portforlio
            </h5>
          </a>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            Information Technology
          </p>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            National University Management
          </p>
          <h3>08-15-2025</h3>
        </div>
      </div>
    </div>
  );
}
