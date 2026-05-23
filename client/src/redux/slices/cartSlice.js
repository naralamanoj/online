import { createSlice } from '@reduxjs/toolkit';

const getInitialState = () => {
  if (typeof window !== 'undefined') {
    const items = localStorage.getItem('cartItems');
    const totalQuantity = localStorage.getItem('cartTotalQuantity');
    const totalPrice = localStorage.getItem('cartTotalPrice');
    return {
      items: items ? JSON.parse(items) : [],
      totalQuantity: totalQuantity ? parseInt(totalQuantity, 10) : 0,
      totalPrice: totalPrice ? parseFloat(totalPrice) : 0,
      loading: false,
      error: null
    };
  }
  return {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
    loading: false,
    error: null
  };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: getInitialState(),
  reducers: {
    setCart: (state, action) => {
      // Sync with server cart payload
      state.items = action.payload.items.map(item => ({
        product: item.product,
        quantity: item.quantity,
        price: item.price
      }));
      state.totalPrice = action.payload.totalPrice;
      state.totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('cartItems', JSON.stringify(state.items));
        localStorage.setItem('cartTotalQuantity', state.totalQuantity.toString());
        localStorage.setItem('cartTotalPrice', state.totalPrice.toString());
      }
    },
    addItemLocal: (state, action) => {
      const { product, quantity = 1, price } = action.payload;
      const existingItem = state.items.find(item => item.product._id === product._id || item.product === product._id);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ product, quantity, price });
      }

      state.totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
      state.totalPrice = Math.round(state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 100) / 100;

      if (typeof window !== 'undefined') {
        localStorage.setItem('cartItems', JSON.stringify(state.items));
        localStorage.setItem('cartTotalQuantity', state.totalQuantity.toString());
        localStorage.setItem('cartTotalPrice', state.totalPrice.toString());
      }
    },
    removeItemLocal: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(item => {
        const id = item.product._id || item.product;
        return id !== productId;
      });

      state.totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
      state.totalPrice = Math.round(state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 100) / 100;

      if (typeof window !== 'undefined') {
        localStorage.setItem('cartItems', JSON.stringify(state.items));
        localStorage.setItem('cartTotalQuantity', state.totalQuantity.toString());
        localStorage.setItem('cartTotalPrice', state.totalPrice.toString());
      }
    },
    updateQuantityLocal: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(i => (i.product._id || i.product) === productId);
      if (item) {
        item.quantity = quantity;
      }

      state.totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
      state.totalPrice = Math.round(state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 100) / 100;

      if (typeof window !== 'undefined') {
        localStorage.setItem('cartItems', JSON.stringify(state.items));
        localStorage.setItem('cartTotalQuantity', state.totalQuantity.toString());
        localStorage.setItem('cartTotalPrice', state.totalPrice.toString());
      }
    },
    clearCartLocal: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;

      if (typeof window !== 'undefined') {
        localStorage.removeItem('cartItems');
        localStorage.removeItem('cartTotalQuantity');
        localStorage.removeItem('cartTotalPrice');
      }
    }
  }
});

export const {
  setCart,
  addItemLocal,
  removeItemLocal,
  updateQuantityLocal,
  clearCartLocal
} = cartSlice.actions;

export default cartSlice.reducer;
