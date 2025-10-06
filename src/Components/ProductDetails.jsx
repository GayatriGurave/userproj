import { Box, Card, CardContent, CardMedia, Grid2, Typography } from '@mui/material'
import React from 'react'
import { useLocation } from 'react-router-dom'

const ProductDetails = () => {
    let prodData = useLocation().state
    return (
        <>
            <Box sx={{padding : 2}}>
                <Typography variant='h5'>Details</Typography>
                <Grid2 container spacing={3} padding={2}>
                    <Card><CardMedia size={{width:"100%",height:"100%"}} component="img" height="250"
                                                                image={prodData.thumbnail} /> <CardMedia />
                        <CardContent>
                            
                    <Typography variant='h4'>Id : {prodData.id}</Typography>
                    <Typography variant='h4'>Title : {prodData.title}</Typography>
                    <Typography variant='h4'>Price : {prodData.price}</Typography>
                    <Typography variant='h4'>Quantity : {prodData.quantity}</Typography>
                    <Typography variant='h4'>Totle : {prodData.total}</Typography>
                        </CardContent>
                    </Card>
                </Grid2>
            </Box>
        </>

    )
}

export default ProductDetails