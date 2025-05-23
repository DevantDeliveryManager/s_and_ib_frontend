import { createSlice } from "@reduxjs/toolkit";

const RouteSlice = createSlice({
    name: "Route Slice",
    initialState: {
     route: <any>[],
        isFetchRoute: false
    },
    reducers: {
        getRoute: (state, action) => {
            state.route  = action.payload;state.isFetchRoute
        },
        saveRoute : (state, action) => {
            state.route= [...state.route, action.payload];
        },
        updateRoute: (state, action) => {
            const index = state.route.findIndex((e: any) => e._id === action.payload._id);state.route[index] = action.payload;
        },
        deleteRoute: (state, action) => {
            state.route = state. route.filter((e: any) => e._id !== action.payload._id);
        }
    }
});

export const { getRoute, saveRoute, updateRoute, deleteRoute } = RouteSlice.actions;
export default RouteSlice.reducer;