import { Box, Button, TextField, Typography } from '@mui/material'
import axios from 'axios'
import React from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../redux/UserSlice'
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from 'react-router-dom'
const Login = () => {
    let dispatcher = useDispatch()
    let navigate = useNavigate()
    let dologin =async (e)=>{
        e.preventDefault()
        let formEntries = new FormData(e.target)
        let loginUserData = Object.fromEntries(formEntries.entries())
        console.log(loginUserData);
        try {
            let loginResult = await axios.post('http://localhost:5000/api/login',loginUserData)
            console.log("Data",loginResult.data.msg);
            dispatcher(login(loginResult.data.data))
            
        } catch (error) {
            console.log(error.response.data.msg);
        }
    }
  return (
    <>
    <Typography variant='h5'>Login User</Typography>
    <Box sx={{display:'flex', flexDirection:'column',
          justifyContent:'center',
          alignItems:'center',
          height:"100vh",
          width:"100%"
    }}>
        
        <Box component='form' onSubmit={(e)=>dologin(e)}
        sx={{display:'flex', flexDirection:'column',gap:2}}>
            <TextField  type='email' label='Enter the email' name='Email'/>
        <TextField type='password' label='Enter the password' name='Password'/>
        <Button type='submit' variant='contained' color='primary' 
        onClick={()=>navigate('/profile')}
        >Login</Button>
        </Box>
    </Box>
    </> 
  )
}

export default Login