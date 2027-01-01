import { Link } from "react-router";

const NavBar = () => {
  return (
    <>
      <nav className="flex items-center justify-center lg:justify-between py-4 px-10">
        <section className="hidden lg:block">
          <Link className="hover:cursor-pointer" to="/">
            saycheese | <span className="text-red-500">v0.0.1</span>
          </Link>
        </section>

        <section className="flex gap-[5vw]">
          <Link className="hover:cursor-pointer" to="/">
            home
          </Link>
          <Link className="hover:cursor-pointer" to="/photobooth">
            photobooth
          </Link>
          <Link className="hover:cursor-pointer" to="/gallery">
            gallery
          </Link>
        </section>
      </nav>
    </>
  );
};

export default NavBar;
