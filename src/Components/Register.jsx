
import {
    Box, Button, FormControl,
    FormControlLabel, Radio,
    FormLabel, TextField,
    RadioGroup,
    Typography
} from '@mui/material'

import React from 'react'
import { registerUser } from '../redux/UserSlice'
import { useDispatch } from 'react-redux'
import axios from 'axios'
const Register = () => {
    let dispatcher = useDispatch()
    let submitFormData =async (event) => {
        event.preventDefault()
        let formEntries = new FormData(event.target)
        let formDataObject = Object.fromEntries(formEntries.entries())
        console.log("DATA", formDataObject);
        dispatcher(registerUser(formDataObject))
        try {
            let register = await axios.post('http://localhost:5000/api/create',formDataObject)
            console.log('Data',register);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <Typography variant='h4'>Register User</Typography>

            <Box sx={{
                display: 'flex',
                alignItems: "center",
                justifyContent: "center",
                height: "100vh",
                width: "100%"
            }}>
                <Box component="form"
                    onSubmit={(e) => submitFormData(e)}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px"
                    }}>
                    <TextField type='text' label="Enter User Name" variant='outlined' name='Name'></TextField>
                    <TextField type='email' label="Enter User Email" variant='outlined' name='Email'></TextField>
                    <TextField type='tel' label="Enter User Mobile" variant='outlined' name='Mobile'></TextField>
                    <TextField type='password' label="Enter User Password" variant='outlined' name='Password'></TextField>

                    <FormControl>
                        <FormLabel id="gender">Gender</FormLabel>
                        <RadioGroup
                            row
                            defaultValue="female"
                            name="gender"
                        >
                            <FormControlLabel value="female" control={<Radio />} label="Female" />
                            <FormControlLabel value="male" control={<Radio />} label="Male" />
                            <FormControlLabel value="other" control={<Radio />} label="Other" />
                        </RadioGroup>
                    </FormControl>

                    <Button onSubmit={submitFormData} type='submit' variant='contained' color='success'>
                        Register
                    </Button>
                </Box>
            </Box>
        </>
    )
}

export default Register
