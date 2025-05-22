import { createSlice } from "@reduxjs/toolkit";


const LocationSlice = createSlice({
    name: "Location Slice",
    initialState: {
        isFetchLocation: <Boolean>false,
        location: <any>[],
    },
    reducers: {
        saveLocation: (state, action) => {
            state.location = [action.payload, ...state.location];
        },
        getLocation: (state, action) => {
            state.location = action.payload;
            state.isFetchLocation = true;
        },
        updateLocation: (state, action) => {
            const index = state.location.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.location[index] = action.payload;
        },
        deleteLocation: (state, action) => {
            state.location = state.location.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveLocation, getLocation, updateLocation, deleteLocation } = LocationSlice.actions;
export default LocationSlice.reducer;