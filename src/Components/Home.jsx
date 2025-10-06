import { Box, Button, Slider, Typography } from '@mui/material'
import React, { useState } from 'react'

const Home = () => {
  let [counter, setcounter] = useState(0)
  const [color, setcolor] = useState("red")
  const [Gfontsize, setfontsize] = useState(10)
  const [display, setdisplay] = useState(true)
  let names = ["gayatri","chetan","kartik","sudhir"]
  return (
    <>
    <Box>
      <Button onClick={()=>{
        if(counter>0){
          setcounter(--counter)
        }
      }} variant='contained' color='error'>-</Button>

      <Typography>{counter}</Typography>
      <Typography>{names[counter]}</Typography>

      <Button onClick={()=>{
        if(counter==names.length-1){
        counter=-1
        }
        setcounter(++counter)
      }} variant='contained' color='success'>+</Button>

    </Box>
    <Box sx={{height:"100px", width:"100px",backgroundColor:color,marginLeft:"100px"}}
    onClick={()=>{
      setcolor("yellow")
    }}
    >
     
   </Box>
    <h1>toggle in react</h1>
    <Button onClick={()=>setdisplay(!display)} variant='contained'>Toggle</Button>
    {
      display?<h1>Gayatri Gurave</h1> : null
      
    }
       
   <Box>
   <Slider
  aria-label="FontSize"
  defaultValue={0}
  valueLabelDisplay="auto"
  step={5}
  marks
 max={100}
 onChange={(e)=>setfontsize(e.target.value)}

/>
  <Typography sx={{fontSize:Gfontsize}}>Gayatri</Typography>
   </Box>
  </>
  )
}

export default Home