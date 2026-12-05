"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import {
  HiBadgeCheck,
  HiBeaker,
  HiOutlineX,
  HiUser,
  HiUserGroup,
} from "react-icons/hi";
import Logo from "../../../public/logo.png";

export default function MobileMenu() {
  const [navShow, setNavShow] = useState(false);
  const data = [
    {
      title: "About",
      href: "/about",
      icon: HiUser,
    },
    {
      title: "Projects",
      href: "/projects",
      icon: HiBeaker,
    },
    {
      title: "Certifications",
      href: "/certifications",
      icon: HiBadgeCheck,
    },
    {
      title: "Activities",
      href: "/activities",
      icon: HiUserGroup,
    },
  ];

  useEffect(() => {
    document.body.style.overflow = navShow ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [navShow]);

  useEffect(() => {
    if (!navShow) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavShow(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navShow]);

  const onToggleNav = () => {
    setNavShow((status) => !status);
  };

  return (
    <>
      <button
        aria-label="Open Menu"
        aria-expanded={navShow}
        aria-controls="mobile-menu-drawer"
        onClick={onToggleNav}
        className="md:hidden dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-md p-2"
      >
        <RxHamburgerMenu className="text-xl" aria-hidden="true" />
      </button>
      <div
        id="mobile-menu-drawer"
        aria-hidden={!navShow}
        className={`md:hidden fixed left-0 top-0 z-10 h-full w-full transform transition-all duration-[600ms] ease-[cubic-bezier(0.7,0,0,1)] dark:bg-zinc-900 bg-white ${
          navShow
            ? "translate-x-0 rounded-none visible"
            : "translate-x-full invisible pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between mt-6 px-8">
          <Link href="/" onClick={onToggleNav} tabIndex={navShow ? 0 : -1}>
            <Image src={Logo} width={35} height={35} alt="logo" />
          </Link>

          <button
            aria-label="Close Menu"
            onClick={onToggleNav}
            tabIndex={navShow ? 0 : -1}
            className={`md:hidden dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-full p-2 duration-500 ${
              !navShow ? "-rotate-[360deg]" : ""
            }`}
          >
            <HiOutlineX className="text-xl" aria-hidden="true" />
          </button>
        </div>
        <nav className="flex flex-col mt-6" aria-label="Mobile Navigation">
          {data.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              tabIndex={navShow ? 0 : -1}
              className="flex items-center gap-x-2 font-incognito font-semibold text-lg dark:shadow-line-dark shadow-line-light p-6 group"
              onClick={onToggleNav}
            >
              <link.icon
                className="text-zinc-500 group-hover:dark:text-white group-hover:text-zinc-800 duration-300"
                aria-hidden="true"
              />
              {link.title}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
