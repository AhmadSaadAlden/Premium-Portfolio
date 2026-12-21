import { authService } from "@/services/authService";
import { LoginCredentials, User } from "@/types/auth";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    user : User | null
    isAuthenticated : boolean
    isLoading : boolean
    error : string | null
}

const initialState : AuthState = {
    user : null,
    isAuthenticated : false,
    isLoading : false,
    error : null,
}

// Async Thunk لتسجيل الدخول
export const loginUser = createAsyncThunk("auth/login",
    async (credentials : LoginCredentials, {rejectWithValue}) => {
        try {
            const response = await authService.login(credentials)
            return response.user
        } catch (error : any) {
            return rejectWithValue(error.message || "حدث خطأ اثناء تسجيل الدخول")
        }
    }
)

// Async Thunk لجلب بيانات المستخدم الحالي (Auth Me) - جديد
export const fetchAuthMe = createAsyncThunk(
    "auth/me",
    async (_, {rejectWithValue}) => {
        try{
            const user = await authService.getCurrentUser()
            return user
        } catch ( error : any ) {
            return rejectWithValue(error.message || "حدث خطأ اثناء جلب بيانات المستخدم")
        }
    }
)

// Async Thunk لتسجيل الخروج (يقوم باستدعاء الـ API ومسح الـ Cookie)
export const logoutUser = createAsyncThunk(
    "auth/logout",
    async (_, { rejectWithValue }) => {
        try {
            await authService.logout()
        } catch (error: any) {
            return rejectWithValue(error.message || "حدث خطأ أثناء تسجيل الخروج")
        }
    }
)

const authSlice =  createSlice({
    name : "auth",
    initialState,
    reducers : {
        
        clearError : (state) => {
            state.error = null
        }
    },
    extraReducers : (builder) => {
        builder
        //------------------- Login cases --------------------------
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(loginUser.fulfilled, (state, actions : PayloadAction<User>) => {
                state.isLoading = false
                state.isAuthenticated = true
                state.user = actions.payload
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.payload as string
            })

        //-------------------  Fetch Auth Me cases -------------------
            .addCase(fetchAuthMe.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(fetchAuthMe.fulfilled, (state, action : PayloadAction<User>) => {
                state.isLoading = false
                state.isAuthenticated = true
                state.user = action.payload
            })
            .addCase(fetchAuthMe.rejected, (state, action ) => {
                state.isLoading = false
                state.isAuthenticated = false
                state.user = null
                state.error = action.payload as string
            })
        //-------------------- Logout cases --------------------------
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null
                state.isAuthenticated = false
                state.isLoading = false
                state.error = null
            })
            .addCase(logoutUser.rejected, (state) => {
                state.user = null
                state.isAuthenticated = false
                state.isLoading = false
            })
    }
})

export const { clearError } = authSlice.actions
export default authSlice.reducer