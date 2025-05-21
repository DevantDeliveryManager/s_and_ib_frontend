import { createSlice } from "@reduxjs/toolkit";


const DesignationSlice = createSlice({
    name: "Designation Slice",
    initialState: {
        isFetchDesignation: <Boolean>false,
        designations: <any>[],
    },
    reducers: {
        saveDesignation: (state, action) => {
            state.designations = [action.payload, ...state.designations];
        },
        getDesignation: (state, action) => {
            state.designations = action.payload;
            state.isFetchDesignation = true;
        },
        updateDesignation: (state, action) => {
            const index = state.designations.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.designations[index] = action.payload;
        },
        deleteDesignation: (state, action) => {
            state.designations = state.designations.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveDesignation, getDesignation, updateDesignation, deleteDesignation } = DesignationSlice.actions;
export default DesignationSlice.reducer;