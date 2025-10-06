import { createSlice } from "@reduxjs/toolkit"

const initialState={
    users : {},
    isLogin : false
} 

let userSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        registerUser:(state,actions)=>{
            state.users = actions.payload
        },
        login :(state,actions)=> {
            state.users = actions.payload
            state.isLogin = true
        },
        logout:(state)=>{
            state.users={}
        }
    }
})

export const {registerUser,login,logout} = userSlice.actions

export default userSlice.reducer