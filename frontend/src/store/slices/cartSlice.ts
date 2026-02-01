import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  qty: number;
};

type CartState = {
  items: Record<string, CartItem>;
};

const initialState: CartState = {
  items: {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const it = action.payload;
      const existing = state.items[it.productId];

      if (existing) {
        existing.qty += it.qty;
      } else {
        state.items[it.productId] = { ...it };
      }
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      delete state.items[action.payload];
    },

    incQty: (state, action: PayloadAction<string>) => {
      const it = state.items[action.payload];
      if (it) it.qty += 1;
    },

    decQty: (state, action: PayloadAction<string>) => {
      const it = state.items[action.payload];
      if (!it) return;
      it.qty -= 1;
      if (it.qty <= 0) delete state.items[action.payload];
    },

    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addToCart, removeFromCart, incQty, decQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
