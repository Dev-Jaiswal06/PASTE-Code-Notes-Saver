import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';
const initialState = {
  pastes:localStorage.getItem('pastes') ? JSON.parse(localStorage.getItem('pastes')) : [], 
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addPaste: (state, action) => {
      const paste=action.payload;
      // Check if the paste already exists in the state
      const existingPaste = state.pastes.find((p) => p._id === paste._id);
      if (existingPaste) {
        toast.error("Paste with this ID already exists!");
        return;
      }

      
      state.pastes.push(paste);
      localStorage.setItem('pastes',JSON.stringify(state.pastes));
      toast.success("Paste created successfully!");
    },
    updatePaste: (state, action) => {
      const paste=action.payload;
      const index=state.pastes.findIndex((p) => p._id === paste._id);
      if (index !== -1) {
        state.pastes[index] = paste;
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success("Paste updated successfully!");
      }
    },
    resetPastes: (state) => {
      state.pastes = [];
      localStorage.setItem('pastes', JSON.stringify(state.pastes));
      toast.success("All pastes reset successfully!");
    },
    removePaste: (state, action) => {
      const paste=action.payload;
      const index=state.pastes.findIndex((p) => p._id === paste._id);
      if (index !== -1) {
        state.pastes.splice(index, 1);
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success("Paste removed successfully!");
      }
    }
}})

// Action creators are generated for each case reducer function
export const { addPaste, updatePaste, resetPastes, removePaste } = pasteSlice.actions

export default pasteSlice.reducer   
