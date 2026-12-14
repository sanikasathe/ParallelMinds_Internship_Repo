
import { memo, useState } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Redux/CartSlice";

interface IProduct {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  source: string;
  stock: number;
}

interface ICartItem {
  id: number;
  quantity: number;
  stock: number;
}

interface IRootState {
  cart: {
    cartItems: ICartItem[];
  };
}

interface ProductCardProps {
  product: IProduct;
}

const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const { id, title, price, category, thumbnail, stock } = product;
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");

  const cartItems = useSelector(
    (state: IRootState) => state.cart.cartItems
  );

  const cartItem = cartItems.find((item) => item.id === id);
  const cartQuantity = cartItem ? cartItem.quantity : 0;
  const remainingStock = stock - cartQuantity;

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");

    if (!token || remainingStock <= 0) {
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: id,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Failed to add product to cart");
        return;
      }

      dispatch(addToCart(product));
      setMessage("");
    } catch (error) {
      console.log(error);
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <Card className="product-card">
      <CardContent className="product-content">
        <img src={thumbnail} alt={title} className="product-image" />

        <Typography className="product-title">
          {title}
        </Typography>

        <Typography className="product-category">
          Category: {category}
        </Typography>

        <Typography className="product-price">
          Rs {price}
        </Typography>

        <Typography sx={{ color: remainingStock > 0 ? "green" : "red" }}>
          {remainingStock > 0
            ? `In Stock (${remainingStock})`
            : "Out of Stock"}
        </Typography>

        {message && (
          <Typography color="error">
            {message}
          </Typography>
        )}

        <div className="product-buttons">
          <Button
            variant="contained"
            className="product-button"
            onClick={handleAddToCart}
            disabled={remainingStock <= 0}
          >
            Add To Cart
          </Button>

          <Button
            component={Link}
            to={`/products/${id}`}
            variant="contained"
            className="product-button"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
});

export default ProductCard;
