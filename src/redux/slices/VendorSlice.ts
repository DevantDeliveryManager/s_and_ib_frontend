import { createSlice } from "@reduxjs/toolkit";


const VendorSlice = createSlice({
    name: "Vendor",
    initialState: {
        isFetchVendor: <Boolean>false,
        vendors: <any>[],
    },
    reducers: {
        saveVendor: (state, action) => {
            state.vendors = [action.payload, ...state.vendors];
        },
        getVendor: (state, action) => {
            state.vendors = action.payload;
            state.isFetchVendor = true;
        },
        updateVendor: (state, action) => {
            const index = state.vendors.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.vendors[index] = action.payload;
        },
        deleteVendor: (state, action) => {
            state.vendors = state.vendors.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveVendor, getVendor, updateVendor, deleteVendor } = VendorSlice.actions;
export default VendorSlice.reducer;