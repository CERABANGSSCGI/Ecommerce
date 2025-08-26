import { Link, useNavigate } from "react-router-dom";
import "../styles/NavBarCustomer.css";
import { useContext } from "react";
import { api } from "../../api";
import { AuthContext } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";

const navItems = [
  { name: "Home", link: "/HomeCustomer" },
  { name: "Products", link: "/Products" },
];

function NavBarCustomer() {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const handleSubmit = async () => {
    try {
      await api.post("/logout");
      setUser(null);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Logged Out Failed");
    }
  };

  return (
    <>
      <nav className="navbar-customer navbar navbar-expand-md position-fixed">
        <div className="container ">
          <a href="#" className="navbar-brand p-0">
            <img src="/logo.png" alt="logo" />
          </a>
          <button
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            className="navbar-toggler bg-light"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {navItems.map((item, index) => (
                <li className="nav-item text-center m-3" key={index}>
                  <Link
                    to={item.link}
                    className="text-center text-decoration-none"
                    id="nav-links"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="nav-item text-center m-3">
                <Link
                  to={"/Cart"}
                  className="text-center text-decoration-none position-relative"
                  id="nav-links"
                >
                  {"Cart"}
                  {cartItems.length > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cartItems.length}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
            <a
              onClick={handleSubmit}
              href="/"
              className="p-1 ms-auto d-flex justify-content-center text-decoration-none fs-5"
              id="signin-btn"
            >
              Sign Out
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
export default NavBarCustomer;
