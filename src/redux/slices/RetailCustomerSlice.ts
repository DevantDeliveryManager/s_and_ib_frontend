import { createSlice } from "@reduxjs/toolkit";


const RetailCustomerSlice = createSlice({
    name: "Retail Customer Slice",
    initialState: {
        isFetchRetailCustomer: <Boolean>false,
        retailCustomers: <any>[],
    },
    reducers: {
        saveRetailCustomers: (state, action) => {
            state.retailCustomers = [action.payload, ...state.retailCustomers];
        },
        getRetailCustomers: (state, action) => {
            state.retailCustomers = action.payload;
            state.isFetchRetailCustomer = true;
        },
        updateRetailCustomers: (state, action) => {
            const index = state.retailCustomers.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.retailCustomers[index] = action.payload;
        },
        deleteRetailCustomers: (state, action) => {
            state.retailCustomers = state.retailCustomers.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveRetailCustomers, getRetailCustomers, updateRetailCustomers, deleteRetailCustomers } = RetailCustomerSlice.actions;
export default RetailCustomerSlice.reducer;