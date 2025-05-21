import { createSlice } from "@reduxjs/toolkit";


const VendorProposalSlice = createSlice({
    name: "Vendor Proposal",
    initialState: {
        isVendorProposalsFetch: <Boolean>false,
        vendorProposals: <any>[],
    },
    reducers: {
        // Vendor Proposal
        saveVendorProposal: (state, action) => {
            state.vendorProposals = [action.payload, ...state.vendorProposals];
        },
        getVendorProposal: (state, action) => {
            state.vendorProposals = action.payload;
            state.isVendorProposalsFetch = true;
        },
        updateVendorProposal: (state, action) => {
            const index = state.vendorProposals.findIndex((x: any) => x._id === action.payload._id);
            state.vendorProposals[index] = action.payload;
        },
        deleteVendorProposal: (state, action) => {
            state.vendorProposals = state.vendorProposals.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveVendorProposal, getVendorProposal, updateVendorProposal, deleteVendorProposal } = VendorProposalSlice.actions;
export default VendorProposalSlice.reducer;