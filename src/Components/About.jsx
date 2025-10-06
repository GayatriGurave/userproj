import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'


const About = () => {
  const [counter, setcounter] = useState(0)
  
  const [name, setname] = useState("")
  const [pass, setpass] = useState("")
  const [email, setemail] = useState("")
  return (
    <>
    <h1>{counter}</h1>
    <Button variant='contained' onClick={()=>setcounter(counter+1)}>Counter</Button>
    {
      counter==1?<h1>condition 1</h1>
      :counter==2?<h1>condition 2</h1>
      :counter==3?<h1>condition 3</h1>
      :counter==4?<h1>condition 4</h1>
      :null
    }
    
     <Box m={10} >
      
       <TextField placeholder='Enter  name' value={name}  onChange={(e)=>setname(e.target.value)}></TextField>
       <TextField placeholder='Enter password ' value={pass} type='password' onChange={(e)=>setpass(e.target.value)}></TextField>
       <TextField placeholder='Enter email' value={email} type='email'  onChange={(e)=>setemail(e.target.value)}></TextField>
       <Typography variant='h4'>{name}</Typography>
       <Typography variant='h4'>{pass}</Typography>
       <Typography variant='h4'>{email}</Typography>
       <Button variant='contained' onClick={()=>{setname("");setpass("");setemail("")}}>Clear</Button>
       <Button type='submit' variant='contained'>Submit</Button>
     </Box>
    
    </>
  )
}

export default About