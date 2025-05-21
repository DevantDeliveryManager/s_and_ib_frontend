import { createSlice } from "@reduxjs/toolkit";


const AuthSlice = createSlice({
    name: "Auth",
    initialState: {
        user: null,
        loggedIn: false,
        userPermissions: [],
        firstModal: true,
        settings: <any>[]
    },
    reducers: {
        setLoggedInUser: (state, action) => {
            state.user = action.payload;
            state.loggedIn = true;
        },
        logOutUser: (state) => {
            state.user = null;
            state.loggedIn = false;
        },

        // SETTINGS
        getSettings: (state, action) => {
            state.settings = action.payload;
        },
        saveSettings: (state, action) => {
            const index = state.settings.findIndex((x: any) => x.key == action.payload.key);
            state.settings[index] = action.payload;
        },

        // PERMISSIONS
        setPermissions: (state, action) => {
            state.userPermissions = action.payload;
        },
        removePermission: (state) => {
            state.userPermissions = [];
        }
    }
});

export const { setLoggedInUser, logOutUser, getSettings, saveSettings, setPermissions, removePermission } = AuthSlice.actions;
export default AuthSlice.reducer;