import { createSlice } from "@reduxjs/toolkit";


const PayrollHeadSlice = createSlice({
    name: "Payroll Head",
    initialState: {
        isFetchPayrollHead: <Boolean>false,
        payrollHeads: <any>[],
    },
    reducers: {
        savePayrollHead: (state, action) => {
            state.payrollHeads = [action.payload, ...state.payrollHeads];
        },
        getPayrollHead: (state, action) => {
            state.payrollHeads = action.payload;
            state.isFetchPayrollHead = true;
        },
        updatePayrollHead: (state, action) => {
            const index = state.payrollHeads.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.payrollHeads[index] = action.payload;
        },
        // deletePayrollHead: (state, action) => {
        //     state.payrollHeads = state.payrollHeads.filter((x: any) => x._id !== action.payload);
        // }
    }
});

export const { savePayrollHead, getPayrollHead, updatePayrollHead } = PayrollHeadSlice.actions;
export default PayrollHeadSlice.reducer;