import { createSlice } from "@reduxjs/toolkit";


const WholesaleCustomerSlice = createSlice({
    name: "Wholesale Customer Slice",
    initialState: {
        isFetchWholesaleCustomer: <Boolean>false,
        wholesaleCustomers: <any>[],
    },
    reducers: {
        saveWholesaleCustomers: (state, action) => {
            state.wholesaleCustomers = [action.payload, ...state.wholesaleCustomers];
        },
        getWholesaleCustomers: (state, action) => {
            state.wholesaleCustomers = action.payload;
            state.isFetchWholesaleCustomer = true;
        },
        updateWholesaleCustomers: (state, action) => {
            const index = state.wholesaleCustomers.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.wholesaleCustomers[index] = action.payload;
        },
        deleteWholesaleCustomers: (state, action) => {
            state.wholesaleCustomers = state.wholesaleCustomers.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveWholesaleCustomers, getWholesaleCustomers, updateWholesaleCustomers, deleteWholesaleCustomers } = WholesaleCustomerSlice.actions;
export default WholesaleCustomerSlice.reducer;