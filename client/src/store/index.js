import { configureStore } from '@reduxjs/toolkit';
import bookingCartReducer from './bookingCartSlice';

export const store = configureStore({
  reducer: {
    bookingCart: bookingCartReducer,
  },
});
