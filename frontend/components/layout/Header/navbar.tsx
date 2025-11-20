"use client";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import ThemeToggle from "@/components/theme-toggle";
import { Header as HeaderType } from "@/types/payload-types";
import { Logo } from "./logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Navbar = ({ data }: { data: HeaderType }) => {
  return (
    <nav className="h-16 bg-background border-b border-accent">
      <div className="h-full flex items-center justify-between max-w-(--breakpoint-xl) mx-auto px-4 sm:px-6">
        <Logo />

        {/* Desktop Menu */}
        <NavMenu className="hidden md:block" data={data} />

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageSwitcher />
          {/* Mobile Menu */}
          <div className="md:hidden">
            <NavigationSheet data={data} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
