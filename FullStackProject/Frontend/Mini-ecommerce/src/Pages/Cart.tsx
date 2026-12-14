
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Container, Button, Typography } from "@mui/material";
import {
  updateQuantity,
  removeFromCart,
  setCartItems,
} from "../Redux/CartSlice";

interface ICartItem {
  id: number;
  cartItemId?: number;
  title: string;
  price: number;
  quantity: number;
  stock: number;
}

interface IBackendCartItem {
  cart_item_id: number;
  quantity: number;
  products: {
    product_id: number;
    product_name: string;
    price: number | string;
    stock: number;
  };
}

function CartItem({
  product,
  onRemove,
  onQuantityChange,
}: {
  product: ICartItem;
  onRemove: () => void;
  onQuantityChange: (quantity: number) => void;
}) {
  const quantity = product.quantity || 1;

  return (
    <div className="cart-item">
      <Typography className="cart-product-name">
        {product.title}
      </Typography>

      <Typography className="cart-price">
        Price: Rs {product.price}
      </Typography>

      <div className="cart-actions">
        <Button
          className="quantity-button"
          variant="outlined"
          disabled={quantity === 1}
          onClick={() => onQuantityChange(quantity - 1)}
        >
          -
        </Button>

        <Typography className="cart-quantity">
          {quantity}
        </Typography>

        <Button
          className="quantity-button"
          variant="outlined"
          disabled={quantity >= product.stock}
          onClick={() => onQuantityChange(quantity + 1)}
        >
          +
        </Button>

        <Button
          className="remove-button"
          variant="contained"
          color="error"
          onClick={onRemove}
        >
          Remove
        </Button>
      </div>

      <Typography className="cart-subtotal">
        Total: Rs {(product.price * quantity).toFixed(2)}
      </Typography>
    </div>
  );
}

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const cartItems = useSelector(
    (state: {
      cart: {
        cartItems: ICartItem[];
        cartLoaded: boolean;
      };
    }) => state.cart.cartItems
  );

  const cartLoaded = useSelector(
    (state: {
      cart: {
        cartItems: ICartItem[];
        cartLoaded: boolean;
      };
    }) => state.cart.cartLoaded
  );

  useEffect(() => {
    if (cartLoaded) {
      setLoading(false);
      return;
    }

    async function loadCart() {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please log in to view your cart.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:3001/api/cart", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load cart.");
        }

        const items: IBackendCartItem[] = Array.isArray(data)
          ? data
          : data.cartItems ?? data.cartItem ?? [];

        dispatch(setCartItems(items));
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Failed to load cart."
        );
      } finally {
        setLoading(false);
      }
    }

    loadCart();
  }, [dispatch, cartLoaded]);

  function changeQuantity(product: ICartItem, quantity: number) {
    if (quantity < 1 || quantity > product.stock) {
      return;
    }

    dispatch(updateQuantity({ id: product.id, quantity }));
    setMessage("");
  }

  async function removeItem(product: ICartItem) {
    if (!product.cartItemId) return;

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:3001/api/cart/${product.cartItemId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to remove product.");
      }

      dispatch(removeFromCart(product.id));
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to remove product."
      );
    }
  }

  const totalItems = cartItems.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const totalAmount = cartItems.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const discount = totalAmount * 0.1;
  const finalAmount = totalAmount - discount;

  if (loading) {
    return (
      <Container className="page cart-page">
        <Typography>Loading cart...</Typography>
      </Container>
    );
  }

  return (
    <Container className="page cart-page">
      <Typography variant="h4" className="title">
        Shopping Cart
      </Typography>

      {message && (
        <Typography color="error">{message}</Typography>
      )}

      {cartItems.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <div className="cart-layout">
          <div className="cart-products">
            {cartItems.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                onRemove={() => removeItem(product)}
                onQuantityChange={(quantity) =>
                  changeQuantity(product, quantity)
                }
              />
            ))}
          </div>

          <div className="order-summary">
            <Typography variant="h5" className="summary-title">
              Order Summary
            </Typography>

            <div className="summary-row">
              <Typography>Total Items</Typography>
              <Typography>{totalItems}</Typography>
            </div>

            <div className="summary-row">
              <Typography>Subtotal</Typography>
              <Typography>Rs {totalAmount.toFixed(2)}</Typography>
            </div>

            <div className="summary-row">
              <Typography>Discount (10%)</Typography>
              <Typography>- Rs {discount.toFixed(2)}</Typography>
            </div>

            <div className="summary-total">
              <Typography variant="h6">Total Amount</Typography>
              <Typography variant="h6">
                Rs {finalAmount.toFixed(2)}
              </Typography>
            </div>

            <Button
              variant="contained"
              fullWidth
              className="checkout-button"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </Button>

            <Button
              variant="outlined"
              fullWidth
              className="continue-shopping-button"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      )}
    </Container>
  );
}

export default Cart;
