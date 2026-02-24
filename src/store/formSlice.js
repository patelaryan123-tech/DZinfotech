import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    entries: [],
};

const formSlice = createSlice({
    name: 'form',
    initialState,
    reducers: {
        addEntry: (state, action) => {
            state.entries.push({
                ...action.payload,
                id: Date.now().toString(),
            });
        },
        updateEntry: (state, action) => {
            const { id, data } = action.payload;
            const index = state.entries.findIndex(entry => entry.id === id);
            if (index !== -1) {
                state.entries[index] = { ...state.entries[index], ...data };
            }
        },
        deleteEntry: (state, action) => {
            state.entries = state.entries.filter(entry => entry.id !== action.payload);
        },
    },
});

export const { addEntry, updateEntry, deleteEntry } = formSlice.actions;
export default formSlice.reducer;
