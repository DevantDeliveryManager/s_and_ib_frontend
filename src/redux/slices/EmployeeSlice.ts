import { createSlice } from "@reduxjs/toolkit";


const EmployeeSlice = createSlice({
    name: "Employee Slice",
    initialState: {
        isFetchEmployee: <Boolean>false,
        employees: <any>[],
    },
    reducers: {
        saveEmployee: (state, action) => {
            state.employees = [action.payload, ...state.employees];
        },
        getEmployee: (state, action) => {
            state.employees = action.payload;
            state.isFetchEmployee = true;
        },
        updateEmployee: (state, action) => {
            const index = state.employees.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.employees[index] = action.payload;
        },
        deleteEmployee: (state, action) => {
            state.employees = state.employees.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveEmployee, getEmployee, updateEmployee, deleteEmployee } = EmployeeSlice.actions;
export default EmployeeSlice.reducer;