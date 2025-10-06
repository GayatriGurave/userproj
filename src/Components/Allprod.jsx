import { Box, Button, Card, CardActions, CardContent, CardMedia, Dialog, DialogActions, DialogContent, DialogTitle, Grid2, TextField, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/CartSlice'

const Allprod = () => {
  const [products, setproducts] = useState([])
  const [openDialog, setopenDialog] = useState(false)
  const [newprice, setnewprice] = useState(0)
  const [selectedProd, setselectedProd] = useState({})
  let dispatcher = useDispatch()
  let openupdateDialog= (prod)=>{
       setopenDialog(true)
       setselectedProd(prod)
  }
  let closeupdateDialog= ()=>{
       setopenDialog(false)
       setselectedProd(null)
  }  
 useEffect(() => {
     let fetchproduct = async ()=>{
      let result = await axios.get("http://localhost:5000/api/fetchprod")
      console.log("Data",result.data);
      setproducts(result.data)
     }
       fetchproduct()
 }, [])
 let deleteProduct =async (pId)=>{
  try {
      let result = await axios.delete("http://localhost:5000/api/deleteprod",
        {data : {prodId : pId }})
      console.log(result.data);
  } catch (error) {
     console.log(error);
  }
 }
let updateProdPrice =async () =>{
  try {
    let result = await axios.put("http://localhost:5000/api/updateprice", {
  price: newprice,
  prodId: selectedProd._id
});
    console.log(result.data);
    closeupdateDialog()
  } catch (error) {
    console.log(error);
  }
}
  return (
    <>
    <Box>
      <Grid2 container spacing={3} padding={2}>
      {
        products.map((prod)=>{
          return(
            <Grid2 sx={{sm:12,md:6,lg:3}} key={prod._id}>
              <Card>
                <CardMedia
                sx={{height:190}}
                image={`http://localhost:5000/${prod.prodImage?.replace('\\','/')}`}
                />
                <CardContent>
                  <Typography variant='h4'>{prod.title}</Typography>
                  <Typography variant='h4'>{prod.category}</Typography>
                  <Typography variant='h4' color={prod.price>500?'red':'primary'}>{prod.price}</Typography>
                </CardContent>
                <CardActions>
                 <Button variant='contained' color='error'
                  onClick={()=>{
                    
                    deleteProduct(prod._id)
                  }}
                 >Delete</Button>
                 <Button variant='outlined' color='success'
                 onClick={()=>{dispatcher(addItem(prod))}}
                 >Add to Cart</Button>
                 <Button variant='contained' color='primary' onClick={()=>openupdateDialog(prod)}>Update</Button>
                </CardActions>
              </Card>

            </Grid2>

          )
        })
      }
      </Grid2>
        <Dialog open={openDialog} onClose={closeupdateDialog}>
          <DialogTitle>
            Update Price
          </DialogTitle>
          <DialogContent>
           <TextField onChange={(e)=>setnewprice(e.target.value)} label='Enter Update Price'
            name='price'
            />
          </DialogContent>
          <DialogActions>
            <Button variant='contained' color='success' onClick={()=>{updateProdPrice()}}>Submit</Button>
            <Button variant='contained' color='error' onClick={()=>closeupdateDialog()}>Close</Button>
          </DialogActions>
        </Dialog>
    </Box>
    </>
  )
}

export default Allprod