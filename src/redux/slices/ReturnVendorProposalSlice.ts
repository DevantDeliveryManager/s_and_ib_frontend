import { createSlice } from "@reduxjs/toolkit";


const ReturnVendorProposalSlice = createSlice({
    name: "Vendor Proposal",
    initialState: {
        isReturnVendorProposalsFetch: <Boolean>false,
        returnVendorProposals: <any>[],
    },
    reducers: {
        // Vendor Proposal
        saveReturnVendorProposal: (state, action) => {
            state.returnVendorProposals = [action.payload, ...state.returnVendorProposals];
        },
        getReturnVendorProposal: (state, action) => {
            state.returnVendorProposals = action.payload;
            state.isReturnVendorProposalsFetch = true;
        },
        updateReturnVendorProposal: (state, action) => {
            const index = state.returnVendorProposals.findIndex((x: any) => x._id === action.payload._id);
            state.returnVendorProposals[index] = action.payload;
        },
        deleteReturnVendorProposal: (state, action) => {
            state.returnVendorProposals = state.returnVendorProposals.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveReturnVendorProposal, getReturnVendorProposal, updateReturnVendorProposal, deleteReturnVendorProposal } = ReturnVendorProposalSlice.actions;
export default ReturnVendorProposalSlice.reducer;