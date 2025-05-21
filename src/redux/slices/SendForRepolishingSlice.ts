import { createSlice } from "@reduxjs/toolkit";


const SendForRepolishingSlice = createSlice({
    name: "Send For Repolishing",
    initialState: {
        isSendRepolishingFetch: <Boolean>false,
        sendRepolishingData: <any>[],
    },
    reducers: {
        saveSendRepolishingData: (state, action) => {
            state.sendRepolishingData = [action.payload, ...state.sendRepolishingData];
        },
        getSendRepolishingData: (state, action) => {
            state.sendRepolishingData = action.payload;
            state.isSendRepolishingFetch = true;
        },
        updateSendRepolishingData: (state, action) => {
            const index = state.sendRepolishingData.findIndex((x: any) => x._id === action.payload._id);
            state.sendRepolishingData[index] = action.payload;
        },
        deleteSendRepolishingData: (state, action) => {
            state.sendRepolishingData = state.sendRepolishingData.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveSendRepolishingData, getSendRepolishingData, updateSendRepolishingData, deleteSendRepolishingData } = SendForRepolishingSlice.actions;
export default SendForRepolishingSlice.reducer;