import { 
  Box, 
  Button, 
  Card, 
  CardContent, 
  CardMedia, 
  Chip, 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogContentText, 
  DialogTitle, 
  Grid2, 
  Stack, 
  Typography 
} from '@mui/material'

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Slider from '@mui/material/Slider';
import { addItem } from '../redux/CartSlice';
import { useDispatch } from 'react-redux';

const Products = () => {
  const [allproducts, setallproducts] = useState([])
  const [isOpen, setisOpen] = useState(false)
  const [selectedprod, setselectedprod] = useState(null)
  // const [selectedField, setselectedField] = useState("All")
  const [value, setValue] = useState([20, 500]) // default price range
  let navigate = useNavigate()
   
  let dispatcher = useDispatch()
  // 🔹 Fetch products
  useEffect(() => {
    let fetchProd = async () => {
      let result = await axios.get("https://dummyjson.com/carts")
      console.log("DATA", result.data.carts);
      setallproducts(result.data.carts)
    }
    fetchProd()
  }, [])

  // 🔹 Handle slider change
  const handleChange = ( newValue) => {
    setValue(newValue)
    const filtered = allproducts
    // .flatMap(cart => cart.products) // flatten nested products
    .filter(prod => prod.price >= newValue[0] && prod.price <= newValue[1]);

  console.log(`Products between ₹${newValue[0]} and ₹${newValue[1]}:`, filtered);
  }

  let handleOpen = () => {
    setisOpen(true)
  }

  let handleClose = () => {
    setisOpen(false)
  }

  return (
    <>
      {/* Category Filter */}
      <Stack direction="row" spacing={1} m={2}>
  <Chip label="All" onClick={() => handleChange([0, 1000])} color="primary" />
  <Chip label="Under ₹100" onClick={() => handleChange([0, 100])} color="primary" />
  <Chip label="₹100 - ₹500" onClick={() => handleChange([100, 500])} color="primary" />
  <Chip label="₹500 - ₹1000" onClick={() => handleChange([500, 1000])} color="primary" />
  <Chip label="Above ₹1000" onClick={() => handleChange([1000, 5000])} color="primary" />
</Stack>
      
      {/* Price Range Slider */}
      {/* <Box sx={{ width: 300, margin: "1rem auto" }}>
        <Typography variant="h6" gutterBottom>
          Filter by Price
        </Typography>
        <Slider
          value={value}
          onChange={handleChange}
          valueLabelDisplay="auto"
          min={10}
          max={500}
          step={5}
        />
        <Typography>
          Selected Range: ₹{value[0]} - ₹{value[1]}
        </Typography>
      </Box> */}

      {/* Product List */}
      <Box sx={{ padding: 2 }}>
        <Grid2 container spacing={3} padding={2}>
          {
            allproducts.map((cart) =>
              cart.products
                // 🔹 Apply price filter
                .filter((prod) => prod.price >= value[0] && prod.price <= value[1])
                .map((prod) => (
                  
                  <Grid2 item sx={{ sm: 12, md: 6, lg: 4 }} key={prod.id}>
                    <Card>
                      <CardMedia
                        component="img"
                        height="200"
                        image={prod.thumbnail}
                        alt={prod.title}
                      />
                      <CardContent>
                        <Typography variant='h6'>{prod.title}</Typography>
                        <Typography variant='body2' color={prod.price > 50 ? "error" : "primary"}>
                          Price: ₹{prod.price}
                        </Typography>
                        <Typography variant='body2'>Quantity: {prod.quantity}</Typography>
                        <Typography variant='body2'>Discount: {prod.discountPercentage}%</Typography>
                        <Typography variant='body2' color='primary'>
                          DiscountedTotal: ₹{prod.discountedTotal}
                        </Typography>
                      </CardContent>

                      <Button onClick={() =>{ 
                        dispatcher(addItem(prod))
                        }} color='success' variant='outlined'>
                        Add to Cart
                      </Button>
                      <Button onClick={() => { setselectedprod(prod); handleOpen() }} color='success' variant='outlined'>
                        Details
                      </Button>
                    </Card>
                  </Grid2>
                ))
            )
          }
        </Grid2>
      </Box>
        
      {/* Product Details Dialog */}
      <Dialog open={isOpen} onClose={handleClose}>
        <DialogTitle>Details</DialogTitle>
        <DialogContent>
          <DialogContentText>
            <Typography variant='h5'>Title: {selectedprod?.title}</Typography>
            <Typography variant='h6'>Price: ₹{selectedprod?.price}</Typography>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} variant='text' color='error'>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default Products
