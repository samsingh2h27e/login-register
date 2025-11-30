import { configureStore,createSlice } from "@reduxjs/toolkit";

const initialState = {
    email : "",
    password : ""
}

const InputSlice = createSlice({
    name : "input",
    initialState,
    reducers : {
        updateField : (state,action) => {
            // console.log("enter update field")
            const {name,value} = action.payload
            state[name] = value
        }
    }
})

export const { updateField } = InputSlice.actions;

export default InputSlice.reducer;