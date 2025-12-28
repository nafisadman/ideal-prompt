"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div>
      {/* Navbar */}
      <nav>
        <div className="navbar bg-primary text-primary-content">
          <button className="btn btn-ghost text-xl">Ideal Prompt</button>
        </div>
      </nav>
      <main className="flex justify-center py-5">
        <div className="flex flex-col gap-2 w-full max-w-[50%]">
          {/* Word Count */}
          <div className="bg-primary-content rounded p-2.5">
            <h1 className="text-4xl font-semibold text-primary">
              {wordCount} words
            </h1>
          </div>
          {/* Text Area */}
          <textarea
            placeholder="Start typing, or copy and paste your document here..."
            className="textarea textarea-primary h-fit w-full bg-white text-black"
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>
        </div>
      </main>
    </div>
  );
}
