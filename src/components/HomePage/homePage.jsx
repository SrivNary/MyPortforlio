"use client"
import React from "react";
import { Button } from "flowbite-react";

export default function HomePageShow() {
  return (
    <div>
      <div className="mt-5 bg-gray-200 h-auto flex flex-col items-center justify-center">
        <img src="src\assets\pic.jpg" alt="picture" 
        className="w-32 h-36 rounded-full mt-10"
        />
        <h1 className="text-2xl text-blue-600 mt-10">Hello My Name is Sriv Nary</h1>
        <h2 className="text-2xl text-blue-600 mt-10">Student Full Stack FrontEnd, UI/UX</h2>
        <p className="mt-5">Welcome to my portfolio! I'm a passionate developer focused on creating impactful solutions.</p>
        <Button color="blue" pill className="mt-5">
        My CV
      </Button>
      </div>
    </div>
  );
}
