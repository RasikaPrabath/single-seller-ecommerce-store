import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../../services/authService";

export const initializeAuth = createAsyncThunk(
  "auth/initialize",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await authService.refresh();
      return data.data;
    } catch {
      return rejectWithValue(null);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await authService.login(credentials);
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await authService.register(userData);
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Registration failed");
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await authService.logout();
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user:        null,
    accessToken: null,
    isLoading:   false,
    error:       null,
  },
  reducers: {
    setUser:        (state, action) => { state.user = action.payload; },
    setAccessToken: (state, action) => { state.accessToken = action.payload; },
    clearError:     (state) => { state.error = null; },
    logout:         (state) => { state.user = null; state.accessToken = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeAuth.fulfilled, (state, { payload }) => {
        state.user = payload.user; state.accessToken = payload.accessToken; state.isLoading = false;
      })
      .addCase(initializeAuth.rejected, (state) => { state.isLoading = false; })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.user = payload.user; state.accessToken = payload.accessToken; state.error = null;
      })
      .addCase(loginUser.rejected, (state, { payload }) => { state.error = payload; })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.user = payload.user; state.accessToken = payload.accessToken; state.error = null;
      })
      .addCase(registerUser.rejected, (state, { payload }) => { state.error = payload; })
      .addCase(logoutUser.fulfilled, (state) => { state.user = null; state.accessToken = null; });
  },
});

export const { setUser, setAccessToken, clearError, logout } = authSlice.actions;
export default authSlice.reducer;