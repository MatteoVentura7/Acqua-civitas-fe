import { NavLink } from "react-router-dom";

export default function MainNav() {
  return (
    <nav>
      <ul className="flex gap-x-6 text-md text-black">
        <li>
          <NavLink className="animated-underline" to="/">
            HOME PAGE
          </NavLink>
        </li>
        <li>
          <a href="#">ACQUA POTABILE</a>
        </li>
        <li>
          <a href="#">ACQUA DOMESTICA</a>
        </li>
        <li>
          <a href="#about">CHI SIAMO</a>
        </li>
        <li>
          <a href="#contact">CONTATTI</a>
        </li>
      </ul>
    </nav>
  );
}
