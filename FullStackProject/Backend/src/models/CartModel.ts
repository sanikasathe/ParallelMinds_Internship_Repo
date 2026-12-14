
import db from "../config/prisma.js";

// ADD TO CART

export const addToCart = async (
  userId: number,
  productId: number,
  quantity: number
) => {
  const product = await db.products.findUnique({
    where: {
      product_id: productId
    }
  });

  if (!product) {
    throw new Error("Product not found");
  }

  const existingItem = await db.cart_items.findUnique({
    where: {
      user_id_product_id: {
        user_id: userId,
        product_id: productId
      }
    }
  });

  const currentQuantity = existingItem ? existingItem.quantity : 0;

  if (currentQuantity + quantity > product.stock) {
    throw new Error("Insufficient stock available");
  }

  if (existingItem) {
    return await db.cart_items.update({
      where: {
        cart_item_id: existingItem.cart_item_id
      },
      data: {
        quantity: currentQuantity + quantity
      }
    });
  }

  return await db.cart_items.create({
    data: {
      user_id: userId,
      product_id: productId,
      quantity: quantity
    }
  });
};


// GET CART ITEMS
export const getCartItems = async (userId: number) => {
  const result = await db.cart_items.findMany({
    where: {
      user_id: userId
    },
    include: {
      products: true
    }
  });

  return result;
};

// UPDATE CART QUANTITY
export const updateCartQuantity = async (
  cartItemId: number,
  quantity: number,
  userId: number
) => {
  const existingItem = await db.cart_items.findFirst({
    where: {
      cart_item_id: cartItemId,
      user_id: userId
    },
    include: {
      products: true
    }
  });

  if (!existingItem) {
    return null;
  }

  if (quantity > existingItem.products.stock) {
    throw new Error("Insufficient stock available");
  }

  return await db.cart_items.update({
    where: {
      cart_item_id: cartItemId
    },
    data: {
      quantity: quantity
    },
    include: {
      products: true
    }
  });
};

//delete
export const deleteCartItem = async (
  cartItemId: number,
  userId: number
) => {
  const result = await db.cart_items.deleteMany({
    where: {
      cart_item_id: cartItemId,
      user_id: userId
    }
  });

  if (result.count === 0) {
    return null;
  }

  return { cart_item_id: cartItemId };
};