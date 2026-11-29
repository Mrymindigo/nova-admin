import { configureStore } from '@reduxjs/toolkit';
import { saveToken } from '../storage/authStorage';
import { saveSettings } from '../storage/settingStorage';
import authReducer from './authSlice';
import settingsReducer from './settingsSlice';
import usersReducer from './usersSlice';
import productsReducer from './productsSlice';

export const store = configureStore({
    reducer: {
        settings: settingsReducer,
        auth: authReducer,
        users: usersReducer,
        products: productsReducer,
    },
});

store.subscribe(() => {
    const { settings, auth } = store.getState();
    saveSettings(settings.mode, settings.language);
    saveToken(auth.token);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;