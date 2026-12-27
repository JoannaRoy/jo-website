import type React from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/blog", label: "Blog" },
  { to: "/projects", label: "Projects" },
  { to: "/binjo", label: "BINJO" },
];

const NavBar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-(--white)/90 backdrop-blur-sm border-b border-black/20">
      <div className="flex items-center justify-between w-full px-4 sm:px-8 md:px-12 lg:px-16 py-3">
        <Link
          to="/"
          className="group flex items-center gap-2 font-bold! text-sm sm:text-base text-black! no-underline tracking-tight hover:text-(--sky-reflection)! transition-colors"
          aria-label="Home"
        >
          <img
            src="/smiley.png"
            alt=""
            className="h-10 w-10 md:h-11 md:w-11 transition-transform duration-300 group-hover:rotate-12"
          />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  "text-sm sm:text-base font-bold! px-3 sm:px-4 py-1.5 rounded-md border-2 border-black transition-colors no-underline",
                  isActive
                    ? "text-black! bg-(--sunflower-gold)"
                    : "text-black/80! bg-(--sky-reflection) hover:border-black/35",
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
