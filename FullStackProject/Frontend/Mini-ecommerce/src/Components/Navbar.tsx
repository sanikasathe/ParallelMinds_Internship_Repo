
import { useState, useContext } from "react";
import { Button, Typography, IconButton } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import {  NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ThemeContext } from "../Context/ThemeContext";

interface INavbarProps {
  onLogout: () => void;
}

interface ICartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
}

function Navbar({ onLogout }: INavbarProps) {
  const themeContext = useContext(ThemeContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const cartItems = useSelector(
    (state: { cart: { cartItems: ICartItem[] } }) => state.cart.cartItems
  );

  const cartCount = cartItems.reduce(
    (total, product) => total + product.quantity,
    0
  );

  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  if (themeContext === null) {
    return null;
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    localStorage.setItem("loggedIn", "false");

    setOpen(false);
    onLogout();
    navigate("/login");
  }

  return (
    <nav className={role === "admin" ? "navbar admin-navbar" : "navbar"}>
      <Typography variant="h5" className="logo">
        <span className="logo-icon">M</span>
        Mini Shop
      </Typography>

      <div className="links">
        {role === "admin" ? (
          <>
            <div className="admin-links">
              <NavLink to="/admin" end className={({ isActive }) =>
                isActive ? "admin-nav-link active" : "admin-nav-link"
              }>
                Dashboard
              </NavLink>

              <NavLink to="/admin/products" className={({ isActive }) =>
                isActive ? "admin-nav-link active" : "admin-nav-link"
              }>
                Products
              </NavLink>

              <NavLink to="/admin/orders" className={({ isActive }) =>
                isActive ? "admin-nav-link active" : "admin-nav-link"
              }>
                Orders
              </NavLink>
            </div>

            <div className="profile">
              <IconButton onClick={() => setOpen(!open)} className="profile-icon">
                <AccountCircleIcon fontSize="large" />
              </IconButton>

              {open && (
                <div className="profile-menu">
                  <Typography className="profile-name">{username}</Typography>
                  <Button onClick={handleLogout} className="logout-button">
                    Logout
                  </Button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <NavLink to="/" end className="customer-link">Home</NavLink>
            <NavLink to="/products" className="customer-link">Products</NavLink>
            <NavLink to="/orders/history" className="customer-link">Orders</NavLink>
            <NavLink to="/about" className="customer-link">About</NavLink>

           <NavLink to="/cart" className="customer-link">
  Cart ({cartCount})
</NavLink>

          <Button
  onClick={themeContext.toggleTheme}
  className="theme-button"
>
  {themeContext.theme === "light" ? "Dark Mode" : "Light Mode"}
</Button>

            <div className="profile">
              <IconButton onClick={() => setOpen(!open)} className="profile-icon">
                <AccountCircleIcon fontSize="large" />
              </IconButton>

              {open && (
                <div className="profile-menu">
                  <Typography className="profile-name">{username}</Typography>
                  <Button onClick={handleLogout} className="logout-button">
                    Logout
                  </Button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
