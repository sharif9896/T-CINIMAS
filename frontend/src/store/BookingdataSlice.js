import { createSlice } from "@reduxjs/toolkit";

const BookingdataSlice = createSlice({
    name:"BookingdataSlice",
    initialState:[],
    reducers:{
        addtobook:(state,action)=>{
            return action.payload;
        }
    }
})
export const BookingAction = BookingdataSlice.actions;
export default BookingdataSlice;