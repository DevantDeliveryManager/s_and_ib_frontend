import { createSlice } from "@reduxjs/toolkit";


const SendPolishingSlice = createSlice({
    name: "Send Polishing",
    initialState: {
        isSendPolishingFetch: <Boolean>false,
        sendPolishingData: <any>[],
    },
    reducers: {
        saveSendPolishingData: (state, action) => {
            state.sendPolishingData = [action.payload, ...state.sendPolishingData];
        },
        getSendPolishingData: (state, action) => {
            state.sendPolishingData = action.payload;
            state.isSendPolishingFetch = true;
        },
        updateSendPolishingData: (state, action) => {
            const index = state.sendPolishingData.findIndex((x: any) => x._id === action.payload._id);
            state.sendPolishingData[index] = action.payload;
        },
        deleteSendPolishingData: (state, action) => {
            state.sendPolishingData = state.sendPolishingData.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveSendPolishingData, getSendPolishingData, updateSendPolishingData, deleteSendPolishingData } = SendPolishingSlice.actions;
export default SendPolishingSlice.reducer;