"use cleint";
import React from "react";
import {
  MdCastForEducation,
  MdCode,
  MdOutlineCheckCircle,
} from "react-icons/md";

export default function AboutMe() {
  return (
    <div>
      <div className="flex flex-row items-center justify-around m-auto border">
        <img
          src="src\assets\pic.jpg"
          alt="picture"
          className="w-32 h-36 rounded-full mt-10"
        />
        <div className="mt-20">
          <h2>Introduction</h2>
          <h1 className="text-5xl font-medium mt-5">About Me</h1>
          <p className="mt-20">
            developer with a passion for creating elegant solutions to complex
            problems.
            <br />
            Specialized in modern web technologies and best practices.
          </p>
          <div className="flex flex-row gap-2 mt-5">
            <div class="max-w-sm px-10 py-10 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <MdCastForEducation className="w-10 h-10" />
              <a href="#">
                <h5 class="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                  Education
                </h5>
              </a>
              <p class="mb-3 font-normal text-gray-500 dark:text-gray-400">
                Information Technology <br />
                ISTAD
                <br />
                NUM year 4
              </p>
            </div>
            <div class="max-w-sm px-10 py-10 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <MdCode className="w-10 h-10" />
              <a href="#">
                <h5 class="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                  Project Team
                </h5>
              </a>
              <p class="mb-3 font-normal text-gray-500 dark:text-gray-400">
                Portforlio <br />
                Movie Website
              </p>
            </div>
          </div>
          <div class="max-w-sm px-10 py-10 mt-5 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <MdOutlineCheckCircle className="w-10 h-10" />
            <a href="#">
              <h5 class="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                Experience
              </h5>
            </a>
            <p class="mb-3 font-normal text-gray-500 dark:text-gray-400">
              I joined volunteer work for E School Cambodia. <br />I working
              Customer Services Online
            </p>
          </div>
          <h2 className="mt-40">Skill i haves</h2>
          <div className="flex flex-row mt-10 gap-3">
            <button
              type="button"
              class="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none w-28
               bg-white rounded-lg border border-gray-200 hover:bg-gray-100 
                hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 
                dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 
                dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
            >
              UI/UX
            </button>
            <button
              type="button"
              class="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none w-28
               bg-white rounded-lg border border-gray-200 hover:bg-gray-100 
                hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 
                dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 
                dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
            >
              React
            </button>
            <button
              type="button"
              class="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none w-28
               bg-white rounded-lg border border-gray-200 hover:bg-gray-100 
                hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 
                dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 
                dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
            >
              Next Js
            </button>
          </div>
          <h2 className="mt-40">Languages I speak</h2>
          <div className="flex flex-row mt-10 gap-2">
            <button
              type="button"
              class="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none w-32 flex items-center justify-center
               bg-white rounded-lg border border-gray-200 hover:bg-gray-100 
                hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 
                dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 
                dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
            >
              Khmer.Excellent 
            </button>
            <button
              type="button"
              class="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none w-32 flex items-center justify-center
               bg-white rounded-lg border border-gray-200 hover:bg-gray-100 
                hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 
                dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 
                dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
            >
              English.Midium
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}
