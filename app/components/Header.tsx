"use client";
import { motion } from "motion/react"
import Link from "next/link";
import {
  Home,
  FolderKanban,
  Briefcase,
  Code2,
  Mail,
} from "lucide-react";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Experience", href: "/experience", icon: Briefcase },
  { name: "Skills", href: "/skills", icon: Code2 },
  { name: "Contact", href: "/contact", icon: Mail },
];

export default function Header() {
  const path_name = usePathname();
  return (
    <motion.header
    initial={{opacity: 0, y:20}} 
    animate={{opacity: 1, y:0}}
    transition={{duration: 0.2}}
    className="fixed -bottom-6 left-0 flex items-center justify-center w-full px-4 z-50">

        <nav className="flex justify-center rounded-full bg-[#1e222ba5] bg-linear-to-bl to-orange-900/80 from-zinc-900 backdrop-blur-lg border border-zinc-100/30 shadow-[2px_2px_0px_orangered]">
          <ul className="flex items-center gap-6 px-6 py-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex flex-col items-center hover:scale-115 gap-1 text-xs font-medium text-gray-300 transition-all ease-in hover:text-orange-500 ${item.href === path_name ? "border-b-4 border-orange-500 transition-all duration-200" : ""}`}
                >
                  <item.icon size={16} />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
  
    </motion.header>
  );
}
