import { createSlice } from "@reduxjs/toolkit";


const RejectReasonSlice = createSlice({
    name: "RejectReason Slice",
    initialState: {
        isFetchRejectReasonSlice: <Boolean>false,
        rejectreason: <any>[],
    },
    reducers: {
        saveRejectReason: (state, action) => {
            state.rejectreason = [action.payload, ...state.rejectreason];
        },
        getRejectReason: (state, action) => {
            state.rejectreason = action.payload;
            state.isFetchRejectReasonSlice = true;
        },
        updateRejectReason: (state, action) => {
            const index = state.rejectreason.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.rejectreason[index] = action.payload;
        },
        deleteRejectReason: (state, action) => {
            state.rejectreason = state.rejectreason.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveRejectReason, getRejectReason, updateRejectReason, deleteRejectReason } = RejectReasonSlice.actions;
export default RejectReasonSlice.reducer;