import { encryptValue, images } from "@/services";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  auth: {},

  files: [],
  previews: [],
  document: null,
  selectedUser: {},
  users: [],
  userIds: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    saveAuthData: (state, action) => {
      state.auth = { ...state.auth, ...action?.payload };
      const { data } = encryptValue(JSON.stringify(state.auth));
      localStorage.setItem("jazakallah_mmp_admin", data);
      state.profilePreviews = state.auth?.image
        ? [state.auth?.image]
        : [images.avatar];
    },
    initiateAuthData: (state, action) => {
      state.auth = { ...action?.payload };
      const { data } = encryptValue(JSON.stringify(state.auth));
      localStorage.setItem("jazakallah_mmp_admin", data);
      state.profilePreviews = state.auth?.image
        ? [state.auth?.image]
        : [images.avatar];
    },
    updateAuth: (state, action) => {
      state.auth = { ...state.auth, ...action.payload };
    },
    logout: (state) => {
      state.auth = {};
      localStorage.removeItem("jazakallah_mmp_admin");
    },
  },
});

export const { saveAuthData, logout, updateAuth, initiateAuthData } =
  authSlice.actions;
export default authSlice.reducer;
