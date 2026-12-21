import { configureStore } from "@reduxjs/toolkit";
import themeReducer from './slices/themeSlice'
import languageReducer from './slices/languageSlice'
import authReducer from './slices/authSlice'


export const store = configureStore({
    reducer : {
        theme : themeReducer,
        language : languageReducer,
        auth : authReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch