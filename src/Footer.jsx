import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-100 via-blue-100 to-purple-100 text-gray-700 shadow-inner">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-sm text-center md:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-indigo-600">MyCareerApp</span>.  
          All rights reserved.
        </div>

    
        <div className="flex gap-6 text-sm">
          <a href="/about" className="hover:text-indigo-600 transition">About</a>
          <a href="/contact" className="hover:text-indigo-600 transition">Contact</a>
          <a href="/privacy" className="hover:text-indigo-600 transition">Privacy</a>
          <a href="/terms" className="hover:text-indigo-600 transition">Terms</a>
        </div>

        
        <div className="flex gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-indigo-600 transition"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-indigo-600 transition"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-indigo-600 transition"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
