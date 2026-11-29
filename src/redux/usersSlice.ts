import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RequestStatus } from '../types/Enums/RequestStatus';
import type { NewUser, User } from '../types/user';
import { getNextUserId } from '../utils/services/getNextUserId';
import { createUser, getUsers } from '../utils/services/userService';

interface UsersState {
    items: User[];
    status: RequestStatus;
}

const initialState: UsersState = {
    items: [],
    status: RequestStatus.Idle,
};

export const fetchUsers = createAsyncThunk<User[], void>('users/fetch', () => getUsers(), {
    condition: (_, { getState }) =>
        (getState() as { users: UsersState }).users.status === RequestStatus.Idle,
});

export const createUserThunk = createAsyncThunk<User, NewUser>('users/create', (payload) =>
    createUser(payload),
);

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = RequestStatus.Loading;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = RequestStatus.Succeeded;
                state.items = action.payload;
            })
            .addCase(fetchUsers.rejected, (state) => {
                state.status = RequestStatus.Failed;
            })
            .addCase(createUserThunk.fulfilled, (state, action) => {
                state.items.unshift({ ...action.payload, id: getNextUserId(state.items) });
            });
    },
});

export default usersSlice.reducer;