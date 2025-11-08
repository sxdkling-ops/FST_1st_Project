import React from "react";
import profile_img from "../assets/hero_image.png";

const hero = () => {
  return (
    <section className="flex flex-wrap flex-col md:flex-row items-center justify-evenly pt-20">
      <div className="max-w-lg text-center md:text-left">
        <h1 className="text-2xl md:text-4xl font-bold mb-4 text-secondary">
          All-in-One Shop
        </h1>
        <p className="text-gray-600 text-sm md:text-base mb-4 text-primary">
          {" "}
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quod
          voluptate facilis, voluptatem magni tenetur, aut earum neque provident
          cum sunt animi quam. Impedit et autem necessitatibus facilis sequi
          dolor quasi accusamus expedita, ullam quod cupiditate obcaecati
          voluptatum, amet aut officia ipsam, repellat cumque esse quam veniam
          sit? Vel dignissimos perspiciatis ut nesciunt neque. Nulla deleniti
          beatae porro impedit. Minima obcaecati, impedit deserunt voluptatibus
          id modi quia sint sequi amet dolorem ipsam facilis incidunt. Sit nemo
          hic nobis nostrum ad autem odio nulla officia molestiae numquam dolore
          rerum animi amet eaque consectetur earum dolorum veritatis, ducimus in
          voluptatem soluta quod?
        </p>
        <button className="bg-primary hover:bg-secondary text-white rounded text-sm px-8 py-2">
          Shop Now
        </button>
      </div>

      <div className="">
        <img
          src={profile_img}
          alt="Profile"
          className="w-full max-w-md object-cover"
        />
      </div>
    </section>
  );
};

export default hero;
