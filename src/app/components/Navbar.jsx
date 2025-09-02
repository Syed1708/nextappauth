"use client";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";

export default function Navbar() {
  const { data: session, status } = useSession();
  // console.log(session);
  const handleLogout = async () => {
    await signOut({ redirect: false });
    toast.success("Successfully Logout");
  };

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <a>Item 3</a>
            </li>
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost text-xl">
          daisyUI
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a>Item 1</a>
          </li>
          <li>
            <a>Item 3</a>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        {status === "loading" && (
          <span className="loading loading-spinner loading-sm text-primary"></span>
        )}

        {status === "authenticated" && (
          <>
            <p>{session?.user?.name}</p>
            {session?.user?.image && (
              <Image
                className="px-2 rounded-3xl"
                src={session?.user?.image}
                height={50}
                width={50}
                alt={"avatar"}
              />
            )}

            <button onClick={handleLogout} className="btn">
              Logout
            </button>
          </>
        )}

        {status === "unauthenticated" && (
          <>
            <Link href="/register" className="btn">
              Register
            </Link>
            <Link href="/login" className="btn">
              Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
