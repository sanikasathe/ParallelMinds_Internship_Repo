import type { Request, Response } from "express";
import {
  addToCart,
  getCartItems,
  updateCartQuantity,
  deleteCartItem
} from "../models/CartModel.js";

interface IAuthRequest extends Request {
  user?: {
    userId: number;
    role: string;
  };
}

export const addCartItem = async (req: IAuthRequest, res: Response) => {
  const { productId, quantity } = req.body;
  const userId = req.user?.userId;

  if (!userId) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    const result = await addToCart(
      userId,
      Number(productId),
      Number(quantity)
    );

    res.status(200).json({
      statusCode: 200,
      message: "Product added to cart successfully",
      cartItem: result
    });
  } catch (error) {
  console.log(error);

  if (
    error instanceof Error &&
    error.message === "Insufficient stock available"
  ) {
    res.status(400).json({
      statusCode: 400,
      message: error.message
    });
    return;
  }

  res.status(500).json({
    statusCode: 500,
    message: "Failed to update cart quantity"
  });
}
};

export const viewCart = async (req: IAuthRequest, res: Response) => {
  const userId = req.user?.userId;

  if (!userId) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    const cartItem = await getCartItems(userId);
    res.status(200).json({ statusCode: 200, cartItem });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to get products"
    });
  }
};

export const updateCartItem = async (req: IAuthRequest, res: Response) => {
  const cartItemId = Number(req.params.id);
  const quantity = Number(req.body.quantity);
  const userId = req.user?.userId;

  if (!userId) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  if (!Number.isInteger(cartItemId) || cartItemId < 1 ||
      !Number.isInteger(quantity) || quantity < 1) {
    res.status(400).json({ message: "Invalid cart details" });
    return;
  }

  try {
    const cartItem = await updateCartQuantity(cartItemId, quantity, userId);

    if (!cartItem) {
      res.status(404).json({ message: "Cart item not found" });
      return;
    }

    res.status(200).json({ statusCode: 200, cartItem });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to update cart quantity"
    });
  }
};

export const deleteCartItemById = async (req: IAuthRequest, res: Response) => {
  const cartItemId = Number(req.params.id);
  const userId = req.user?.userId;

  if (!userId) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  if (!Number.isInteger(cartItemId) || cartItemId < 1) {
    res.status(400).json({ message: "Invalid cart item ID" });
    return;
  }

  try {
    const cartItem = await deleteCartItem(cartItemId, userId);

    if (!cartItem) {
      res.status(404).json({ message: "Cart item not found" });
      return;
    }

    res.status(200).json({ statusCode: 200, cartItem });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to remove product from cart"
    });
  }
};
