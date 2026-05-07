import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export type CartItem = {
  id: number;
  title: string;
  price: string;
  imageUrl?: string;
  quantity: number;
};

const initialState: CartItem[] = [];

const cartSlice = createSlice({
  name: 'cart',

  initialState,

  reducers: {
    // Adds product to cart
    addItem: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const existingItem = state.find(
        item => item.id === action.payload.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    // Removes product completely
    removeItem: (state, action: PayloadAction<number>) => {
      return state.filter(item => item.id !== action.payload);
    },

    // Updates quantity manually
    updateQuantity: (
      state,
      action: PayloadAction<{id: number; quantity: number}>,
    ) => {
      const item = state.find(
        cartItem => cartItem.id === action.payload.id,
      );

      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
  },
});

export const {addItem, removeItem, updateQuantity} = cartSlice.actions;

export default cartSlice.reducer;