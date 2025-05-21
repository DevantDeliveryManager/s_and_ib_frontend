import { createSlice } from "@reduxjs/toolkit";


const CuttingAndEdgingVendorSlice = createSlice({
    name: "CuttingAndEdgingVendor",
    initialState: {
        isFetchCuttingAndEdgingVendor: <Boolean>false,
        cuttingAndEdgingVendors: <any>[],
    },
    reducers: {
        saveCuttingAndEdgingVendor: (state, action) => {
            state.cuttingAndEdgingVendors = [action.payload, ...state.cuttingAndEdgingVendors];
        },
        getCuttingAndEdgingVendor: (state, action) => {
            state.cuttingAndEdgingVendors = action.payload;
            state.isFetchCuttingAndEdgingVendor = true;
        },
        updateCuttingAndEdgingVendor: (state, action) => {
            const index = state.cuttingAndEdgingVendors.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.cuttingAndEdgingVendors[index] = action.payload;
        },
        deleteCuttingAndEdgingVendor: (state, action) => {
            state.cuttingAndEdgingVendors = state.cuttingAndEdgingVendors.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveCuttingAndEdgingVendor, getCuttingAndEdgingVendor, updateCuttingAndEdgingVendor, deleteCuttingAndEdgingVendor } = CuttingAndEdgingVendorSlice.actions;
export default CuttingAndEdgingVendorSlice.reducer;