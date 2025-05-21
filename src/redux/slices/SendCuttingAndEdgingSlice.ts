import { createSlice } from "@reduxjs/toolkit";


const SendCuttingAndEdgingSlice = createSlice({
    name: "Send Cutting And Edging",
    initialState: {
        isSendCuttingEdgingFetch: <Boolean>false,
        sendCuttingEdgingData: <any>[],
    },
    reducers: {
        saveSendCuttingEdgingData: (state, action) => {
            state.sendCuttingEdgingData = [action.payload, ...state.sendCuttingEdgingData];
        },
        getSendCuttingEdgingData: (state, action) => {
            state.sendCuttingEdgingData = action.payload;
            state.isSendCuttingEdgingFetch = true;
        },
        updateSendCuttingEdgingData: (state, action) => {
            const index = state.sendCuttingEdgingData.findIndex((x: any) => x._id === action.payload._id);
            state.sendCuttingEdgingData[index] = action.payload;
        },
        deleteSendCuttingEdgingData: (state, action) => {
            state.sendCuttingEdgingData = state.sendCuttingEdgingData.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveSendCuttingEdgingData, getSendCuttingEdgingData, updateSendCuttingEdgingData, deleteSendCuttingEdgingData } = SendCuttingAndEdgingSlice.actions;
export default SendCuttingAndEdgingSlice.reducer;