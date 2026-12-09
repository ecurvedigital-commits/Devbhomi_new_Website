
import { Link } from "react-router-dom";
import logo from "../../assets/images/devb.png";

const Logo = ({ dark = false, onClick }) => (
  <Link
    to="/"
    onClick={onClick}
    className="flex items-center shrink-0"
    aria-label="DevBhoomi Consulting home"
  >
    <img
      src={logo}
      alt="DevBhoomi Consulting Pvt Ltd"
      // The mark is black; show it white on dark backgrounds such as the footer.
      className={`h-12 w-auto object-contain ${dark ? "brightness-0 invert" : ""}`}
    />
  </Link>
);

export default Logo;
