import { createSlice } from "@reduxjs/toolkit";

const readUser = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem("auraDemoUser") || "null");
    return saved && typeof saved.name === "string"
      ? { name: saved.name, authUser: true, image: saved.image || "" }
      : { name: "VIP Member", authUser: true, image: "" };
  } catch {
    return { name: "VIP Member", authUser: true, image: "" };
  }
};

export const authSlice = createSlice({
  name: "auth",
  initialState: { user: readUser(), error: null },
  reducers: {
    login(state, action) {
      const { name, password, image } = action.payload;
      const validName = /^[A-Za-z]{4,10}$/.test(name || "");
      const validPassword = /^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{4,10}$/.test(password || "");

      if (!validName || !validPassword) {
        state.user.authUser = false;
        state.error = !validName
          ? "Username must be 4 to 10 alphabetic characters."
          : "Demo password must be 4-10 characters and include a letter, number and special character.";
        return;
      }

      // This is a frontend-only demo login, not secure authentication. Never retain the password.
      state.user = { name, authUser: true, image: image || "" };
      state.error = null;
      try { sessionStorage.setItem("auraDemoUser", JSON.stringify(state.user)); } catch { /* session-only state */ }
    },
    logout(state) {
      state.user = { name: "", authUser: false, image: "" };
      state.error = null;
      try { sessionStorage.removeItem("auraDemoUser"); } catch { /* ignore unavailable storage */ }
    },
    clearAuthError(state) { state.error = null; },
  },
});

export const { login, logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
