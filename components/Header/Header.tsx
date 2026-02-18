import Link from "next/link";
import { Button } from "../ui/button";

//components
import { NavBar } from "../NavBar";
import { MobileNavBar } from "../MobileNavBar";

const Header = () => {
  return (
    <header className="py-8 xl:py-12 text-white">
      <div className="container mx-auto flex justify-between items-center">
        {/* logo */}
        <Link href={"/"}>
          <h1 className="text-4xl font-semibold">
            Aparna <span className="text-accent-strong">.</span>
          </h1>
        </Link>
        {/* desktop navbar and hire me button*/}
        <div className="hidden xl:flex items-center gap-8">
          <NavBar />
          <Link href={"/contact"}>
            <Button>Hire me</Button>
          </Link>
        </div>
        {/* mobile navbar */}
        <div className="xl:hidden">
          <MobileNavBar />
        </div>
      </div>
    </header>
  );
};

export default Header;
