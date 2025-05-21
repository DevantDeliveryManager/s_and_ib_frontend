import { createSlice } from "@reduxjs/toolkit";


const PolishingVendorSlice = createSlice({
    name: "Vendor",
    initialState: {
        isFetchPolishingVendor: <Boolean>false,
        polishingVendors: <any>[],
    },
    reducers: {
        savePolishingVendor: (state, action) => {
            state.polishingVendors = [action.payload, ...state.polishingVendors];
        },
        getPolishingVendor: (state, action) => {
            state.polishingVendors = action.payload;
            state.isFetchPolishingVendor = true;
        },
        updatePolishingVendor: (state, action) => {
            const index = state.polishingVendors.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.polishingVendors[index] = action.payload;
        },
        deletePolishingVendor: (state, action) => {
            state.polishingVendors = state.polishingVendors.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { savePolishingVendor, getPolishingVendor, updatePolishingVendor, deletePolishingVendor } = PolishingVendorSlice.actions;
export default PolishingVendorSlice.reducer;