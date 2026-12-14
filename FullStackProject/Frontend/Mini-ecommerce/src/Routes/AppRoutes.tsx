
import { Routes, Route, Navigate } from "react-router-dom";
import About from "../Pages/About";
import ProductDetails from "../Pages/ProductDetails";
import Products from "../Pages/Products";
import Cart from "../Pages/Cart";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import AdminDashboard from "../Pages/Admin/AdminDashboard";
import AddProducts from "../Pages/Admin/AddProducts";
import Home from "../Pages/Home";
import Checkout from "../Pages/Checkout";
import ManageOrders from "../Pages/Admin/ManageOrders";
import Orders from "../Pages/Orders";
import ManageProducts from "../Pages/Admin/ManageProducts";

function AppRoutes({ onLogin }: { onLogin: () => void }) {
  const isLoggedIn = localStorage.getItem("loggedIn") === "true";
  const isAdmin = localStorage.getItem("role") === "admin";

  return (
    <Routes>
      <Route
        path="/admin"
        element={
          isLoggedIn && isAdmin ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/admin/add-product"
        element={
          isLoggedIn && isAdmin ? (
            <AddProducts />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
  path="/admin/products"
  element={
    isLoggedIn && isAdmin ? (
      <ManageProducts onProductDelete={() => {}} />
    ) : (
      <Navigate to="/login" replace />
    )
  }
/>
      
<Route
  path="/admin/orders"
  element={
    isLoggedIn && isAdmin ? (
      <ManageOrders />
    ) : (
      <Navigate to="/login" replace />
    )
  }
/>

      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to={isAdmin ? "/admin" : "/"} replace />
          ) : (
            <Login onLogin={onLogin} />
          )
        }
      />

      <Route
        path="/signup"
        element={
          isLoggedIn ? (
            <Navigate to={isAdmin ? "/admin" : "/"} replace />
          ) : (
            <Signup />
          )
        }
      />

      <Route
        path="/products"
        element={
          isLoggedIn && !isAdmin ? (
            <Products />
          ) : (
            <Navigate to={isAdmin ? "/admin" : "/login"} replace />
          )
        }
      />

      <Route
        path="/products/:id"
        element={
          isLoggedIn && !isAdmin ? (
            <ProductDetails />
          ) : (
            <Navigate to={isAdmin ? "/admin" : "/login"} replace />
          )
        }
      />

      <Route
        path="/about"
        element={
          isLoggedIn && !isAdmin ? (
            <About />
          ) : (
            <Navigate to={isAdmin ? "/admin" : "/login"} replace />
          )
        }
      />

      <Route
        path="/cart"
        element={
          isLoggedIn && !isAdmin ? (
            <Cart />
          ) : (
            <Navigate to={isAdmin ? "/admin" : "/login"} replace />
          )
        }
      />

      <Route
        path="/"
        element={
          isLoggedIn && !isAdmin ? (
            <Home />
          ) : (
            <Navigate to={isAdmin ? "/admin" : "/login"} replace />
          )
        }
      />

      <Route
        path="/checkout"
        element={
          isLoggedIn && !isAdmin ? (
            <Checkout />
          ) : (
            <Navigate to={isAdmin ? "/admin" : "/login"} replace />
          )
        }
      />

      <Route
        path="/orders/history"
        element={
          isLoggedIn && !isAdmin ? (
            <Orders />
          ) : (
            <Navigate to={isAdmin ? "/admin" : "/login"} replace />
          )
        }
      />

      <Route
        path="*"
        element={
          <Navigate
            to={isLoggedIn ? (isAdmin ? "/admin" : "/") : "/login"}
            replace
          />
        }
      />
    </Routes>
  );
}

export default AppRoutes;
