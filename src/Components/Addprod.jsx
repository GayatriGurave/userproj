import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Addprod = () => {
  const [selectfile, setselectfile] = useState(null)

  let handleSubtmit= async(e)=>{
    e.preventDefault()
    let formData = new FormData(e.target)
    let reqData = Object.fromEntries(formData.entries())
    console.log("Req",reqData);

    let result = await axios.post("http://localhost:5000/api/createprod",{...reqData,prodImage : selectfile},
      {headers:{
        "Content-Type" : "multipart/form-data"
      }}
    )
    console.log(result.data);
  
  }
  return (
    <>
    <Box component='form' 
    sx={{display:"flex",flexDirection:'column',width:500,gap:2,m:10}}
    onSubmit={handleSubtmit}>
     <TextField
     label='Title'
      name='title'
      type='text'
      required
     />
     <TextField
     label = 'Select Image'
     name = 'prodImage'
     type='file'
     onChange={(e)=>setselectfile(e.target.files[0])}
     />
     <TextField
     label='Price'
     name='price'
     type='number'
     required
     />
     <TextField label='Quantity'
                name='quantity'
                required/>
      <FormControl required>
        <InputLabel>Category</InputLabel>
        <Select
        label='Category'
        name='category'
        >
          <MenuItem value='Electronics'>Electronics</MenuItem>
          <MenuItem value='Clothing'>Clothing</MenuItem>
          <MenuItem value='Books'>Books</MenuItem>
          <MenuItem value='Home and Kitchen'>Home and Kitchen</MenuItem>
          <MenuItem value='Sports'>Sports</MenuItem>
        </Select>
      </FormControl>  
      <Button variant='contained'  type='submit'>Create Product</Button>   
    </Box>
    </>
  )
}

export default Addprod