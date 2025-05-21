import { createSlice } from "@reduxjs/toolkit";

const PermissionSlice = createSlice({
    name: "Permission Slice",
    initialState: {
        permissions: <any>[],
        isFetchPermission: false
    },
    reducers: {
        getPermissions: (state, action) => {
            state.permissions = action.payload;
            state.isFetchPermission = false;
        },
        savePermissions: (state, action) => {
            state.permissions = [...state.permissions, action.payload];
        },
        updatePermissions: (state, action) => {
            const index = state.permissions.findIndex((e: any) => e._id === action.payload._id);
            state.permissions[index] = action.payload;
        },
        deletePermissions: (state, action) => {
            state.permissions = state.permissions.filter((e: any) => e._id !== action.payload._id);
        }
    }
});

export const { getPermissions, savePermissions, updatePermissions, deletePermissions } = PermissionSlice.actions;
export default PermissionSlice.reducer;