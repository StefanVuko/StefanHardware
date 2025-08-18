"use client";

import { AiOutlineHome } from "react-icons/ai";
import Link from "next/link";

function Navbar() {
  return (
    <nav>
      <div className="navbar--left">
        <ul>
          <li className="navbar--item">
            <Link href="/" aria-label="Home">
              <AiOutlineHome />
            </Link>
          </li>
          <li className="navbar--item">
            <Link href="/blogs">Blogs</Link>
          </li>
        </ul>
      </div>
      <div className="navbar--right">
        <ul>
          <li className="navbar--item">
            <Link href="/about">About Me</Link>
          </li>
          <li className="navbar--item">
            <Link href="/login">Login</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
