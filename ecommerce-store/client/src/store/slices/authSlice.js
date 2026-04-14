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
    user: null,
    accessToken: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    setUser: (state, action) => { state.user = action.payload; },
    setAccessToken: (state, action) => { state.accessToken = action.payload; },
    clearError: (state) => { state.error = null; },
    logout: (state) => { state.user = null; state.accessToken = null; },
  },
  extraReducers: (builder) => {
    builder
      // Initialize Auth
      .addCase(initializeAuth.pending, (state) => { state.isLoading = true; })
      .addCase(initializeAuth.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.accessToken = payload.accessToken;
        state.isLoading = false;
        if (payload.accessToken) localStorage.setItem('token', payload.accessToken);
      })
      .addCase(initializeAuth.rejected, (state) => { state.isLoading = false; })
      // Login User
      .addCase(loginUser.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.accessToken = payload.accessToken;
        state.error = null;
        state.isLoading = false;
        if (payload.accessToken) localStorage.setItem('token', payload.accessToken);
        if (payload.refreshToken) localStorage.setItem('refreshToken', payload.refreshToken);
      })
      .addCase(loginUser.rejected, (state, { payload }) => { 
        state.error = payload;
        state.isLoading = false;
      })
      // Register User
      .addCase(registerUser.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.accessToken = payload.accessToken;
        state.error = null;
        state.isLoading = false;
        if (payload.accessToken) localStorage.setItem('token', payload.accessToken);
        if (payload.refreshToken) localStorage.setItem('refreshToken', payload.refreshToken);
      })
      .addCase(registerUser.rejected, (state, { payload }) => { 
        state.error = payload;
        state.isLoading = false;
      })
      // Logout User
      .addCase(logoutUser.fulfilled, (state) => { 
        state.user = null;
        state.accessToken = null;
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
      });
  },
});

export const { setUser, setAccessToken, clearError, logout } = authSlice.actions;
export default authSlice.reducer;