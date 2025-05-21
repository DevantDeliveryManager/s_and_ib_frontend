import { createSlice } from "@reduxjs/toolkit";


const LoadingSlice = createSlice({
    name: "Loading",
    initialState: {
        loading: <Boolean>false,
    },
    reducers: {
        startLoading: (state) => {
            state.loading = true;
        },
        stopLoading: (state) => {
            state.loading = false;
        }
    }
});

export const { startLoading, stopLoading } = LoadingSlice.actions;
export default LoadingSlice.reducer;