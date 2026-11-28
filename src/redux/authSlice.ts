import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loadToken } from '../storage/authStorage';
import { AuthError } from '../types/Enums/AuthError';
import { RequestStatus } from '../types/Enums/RequestStatus';
import type { LoginPayload } from '../types/auth';
import { ApiError } from '../utils/api/apiError';
import { login } from '../utils/services/authService';
import type { RootState } from './store';

interface AuthState {
    token: string | null;
    status: RequestStatus;
    error: AuthError | null;
}

const initialState: AuthState = {
    token: loadToken(),
    status: RequestStatus.Idle,
    error: null,
};

const toAuthError = (error: unknown): AuthError => {
    if (error instanceof ApiError) {
        if (error.status === 401) return AuthError.InvalidCredentials;
        if (error.status === null) return AuthError.Network;
    }
    return AuthError.Unknown;
};

export const loginThunk = createAsyncThunk<string, LoginPayload, { rejectValue: AuthError }>(
    'auth/login',
    async (payload, { rejectWithValue }) => {
        try {
            return await login(payload);
        } catch (error) {
            return rejectWithValue(toAuthError(error));
        }
    },
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.token = null;
            state.status = RequestStatus.Idle;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginThunk.pending, (state) => {
                state.status = RequestStatus.Loading;
                state.error = null;
            })
            .addCase(loginThunk.fulfilled, (state, action) => {
                state.status = RequestStatus.Idle;
                state.token = action.payload;
            })
            .addCase(loginThunk.rejected, (state, action) => {
                state.status = RequestStatus.Failed;
                state.error = action.payload ?? AuthError.Unknown;
            });
    },
});

export const { logout } = authSlice.actions;
export const selectIsAuthenticated = (state: RootState): boolean => Boolean(state.auth.token);
export default authSlice.reducer;