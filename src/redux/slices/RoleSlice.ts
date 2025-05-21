import { createSlice } from "@reduxjs/toolkit";

const RoleSlice = createSlice({
    name: "Role Slice",
    initialState: {
        roles: <any>[],
        isFetchRole: false
    },
    reducers: {
        getRoles: (state, action) => {
            state.roles = action.payload;
            state.isFetchRole = true;
        },
        saveRoles: (state, action) => {
            state.roles = [...state.roles, action.payload];
        },
        updateRoles: (state, action) => {
            const index = state.roles.findIndex((e: any) => e._id === action.payload._id);
            state.roles[index] = action.payload;
        },
        deleteRoles: (state, action) => {
            state.roles = state.roles.filter((e: any) => e._id !== action.payload._id);
        }
    }
});

export const { getRoles, saveRoles, updateRoles, deleteRoles } = RoleSlice.actions;
export default RoleSlice.reducer;