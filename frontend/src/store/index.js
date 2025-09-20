import { configureStore } from "@reduxjs/toolkit";
import movieSlice from "./movieSlice";
import BookingdataSlice from "./BookingdataSlice";
import BookingticketSlice from "./BookingticketSlice";

const movieStore = configureStore({
  reducer: {
    movies: movieSlice.reducer,
    Booking: BookingdataSlice.reducer,
    bookticket: BookingticketSlice.reducer,
  },
});
export default movieStore;
