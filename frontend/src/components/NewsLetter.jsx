
import React from "react";

const NewsLetter = () => {
  return (
    <div className="border border-gray-300 my-6">
      <h1 className="text-3xl font-semibold text-center my-6">
        Join our Newsletter
      </h1>

      <p className="text-sm text-center">
        Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet
        consectetur adipisicing elit. Blanditiis, esse.
      </p>

      <form className="flex justify-center gap-1 my-4">
        
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="w-3/4 border border-gray-300 p-2"
        />

        <button
          type="submit"
          className="border border-black bg-black text-white px-4 py-2"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
