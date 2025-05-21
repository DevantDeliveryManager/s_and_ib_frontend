import { createSlice } from "@reduxjs/toolkit";


const EnquireSlice = createSlice({
    name: "Enquire",
    initialState: {
        isFetchEnquire: <Boolean>false,
        enquires: <any>[],
    },
    reducers: {
        getEnquire: (state, action) => {
            state.enquires = action.payload;
            state.isFetchEnquire = true;
        },
    }
});

export const { getEnquire } = EnquireSlice.actions;
export default EnquireSlice.reducer;