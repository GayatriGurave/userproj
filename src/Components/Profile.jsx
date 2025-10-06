import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../redux/UserSlice'
import { Box, Button, Typography } from '@mui/material'
const Profile = () => {
    let dispatcher = useDispatch()
    let {users} = useSelector((state)=>state.userInfo)
  return (
    <>
    <Box>
        <Typography variant='h6'>Name:{users.Name}</Typography>
        <Typography variant='h6'>Password:{users.Password}</Typography>
        <Typography variant='h6'>Mobile:{users.Mobile}</Typography>
        <Typography variant='h6'>Email:{users.Email}</Typography>
        <Button onClick={()=>{
            dispatcher(logout())
        }} variant='contained' color='error'>Logout</Button>
    </Box>
    </>
  )
}

export default Profile