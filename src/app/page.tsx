"use client";
import Image from "next/image";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to My Website</h1>
      <p className="mb-6">This is the home page built with Next.js 15, TypeScript & TailwindCSS.</p>
      <div className="flex justify-center">
        <Image
          src="/file.svg"
          alt="Next.js Logo"
          width={300}
          height={200}
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default Home;
