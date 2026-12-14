import { createSlice, configureStore } from "@reduxjs/toolkit";

const cart = createSlice({
  name: "cart",
  initialState: {},
  reducers: {
    addItem(state, { payload: plant }) {
      if (!state[plant.id]) state[plant.id] = { ...plant, quantity: 1 };
    },
    increase(state, { payload: id }) {
      if (state[id]) state[id].quantity++;
    },
    decrease(state, { payload: id }) {
      if (state[id] && --state[id].quantity === 0) delete state[id];
    },
    removeItem(state, { payload: id }) {
      delete state[id];
    },
  },
});
export const { addItem, increase, decrease, removeItem } = cart.actions;
export const countPlants = (state) =>
  Object.values(state.cart).reduce((sum, p) => sum + p.quantity, 0);
export const store = configureStore({ reducer: { cart: cart.reducer } });
export default cart.reducer;
