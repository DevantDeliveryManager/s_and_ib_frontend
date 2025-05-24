import { createSlice } from "@reduxjs/toolkit";


const RequisitionSlice = createSlice({
    name: "Requisition Slice",
    initialState: {
        isFetchRequisition: <Boolean>false,
        requisitions: <any>[],
    },
    reducers: {
        saveRequisition: (state, action) => {
            state.requisitions = [action.payload, ...state.requisitions];
        },
        getRequisition: (state, action) => {
            state.requisitions = action.payload;
            state.isFetchRequisition = true;
        },
        updateRequisition: (state, action) => {
            const index = state.requisitions.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.requisitions[index] = action.payload;
        },
        deleteRequisition: (state, action) => {
            state.requisitions = state.requisitions.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveRequisition, getRequisition, updateRequisition, deleteRequisition } = RequisitionSlice.actions;
export default RequisitionSlice.reducer;