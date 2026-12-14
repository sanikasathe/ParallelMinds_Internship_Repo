
import { createSlice } from "@reduxjs/toolkit";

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

interface ICartState {
   cartItems: ICartItem[];
  cartLoaded: boolean;
}

const initialState: ICartState = {
  cartItems: [],
   cartLoaded: false,
  
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.cartItems.find(
        (product) => product.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          ...action.payload,
          price: Number(action.payload.price),
          quantity: 1,
        });
      }
    },

    updateQuantity: (state, action) => {
      const item = state.cartItems.find(
        (product) => product.id === action.payload.id
      );

      if (item && action.payload.quantity >= 1) {
        item.quantity = action.payload.quantity;
      }
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (product) => product.id !== action.payload
      );
    },

   setCartItems: (state, action: { payload: IBackendCartItem[] }) => {
  state.cartItems = action.payload.map((item) => ({
    id: item.products.product_id,
    cartItemId: item.cart_item_id,
    title: item.products.product_name,
    price: Number(item.products.price),
    quantity: item.quantity,
    stock: item.products.stock,
  }));

  state.cartLoaded = true;
},
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  setCartItems,
} = cartSlice.actions;

export default cartSlice.reducer;
