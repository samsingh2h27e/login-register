import { configureStore } from '@reduxjs/toolkit'
import InputReducer from './InputSlice'

export const store = configureStore({
    reducer: {
        input: InputReducer
    }
})
