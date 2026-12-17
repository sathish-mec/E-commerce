import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Paper,
  TextField,
  Button,
  Box,
  Chip,
  Divider,
  Alert,
  styled,
} from '@mui/material';

const CartPage = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [details, setDetails] = useState({
    orderName: '',
    orderLocation: '',
    orderPayment: '',
    orderContact: '',
  });

  useEffect(() => {
    axios
      .get('http://localhost:5000/addproduct')
      .then((res) => setUserData(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  // Renamed from addItem to placeOrder
  const placeOrder = () => {
    if (!selectedProduct) {
      alert('Please select a product first!');
      return;
    }

    const orderPayload = {
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      productPrice: selectedProduct.price,
      productDescription: selectedProduct.description,
      ...details,
    };

    axios
      .post('http://localhost:5000/cart', orderPayload)
      .then((res) => {
        navigate(`/track-order/${res.data._id}`);
      })
      .catch((err) => console.error(err));
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" fontWeight="bold">
          Cart Page
        </Typography>
        <Button style={{marginTop : '20px' , marginBottom : '20px'}} variant="contained" color="primary" onClick={() => navigate('/')}>
          Back to Admin
        </Button>
      </Box>

      {/* Main Layout */}
      <Grid container spacing={4}>
        {/* Product List */}
        <Grid item xs={12} md={7}>
          <Typography variant="h6" gutterBottom>
            1. Select a Product
          </Typography>
          <Grid container spacing={2}>
            {userData.map((item) => {
              const isSelected = selectedProduct?.id === item.id;
              return (
                <Grid item xs={12} sm={6} key={item.id}>
                  <Card
                    elevation={isSelected ? 8 : 3}
                    sx={{
                      borderRadius: 2,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      border: isSelected ? '2px solid #1976d2' : '2px solid transparent',
                    }}
                  >
                    <CardContent>
                      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                        <Chip label={`ID: ${item.id}`} size="small" variant="outlined" />
                        <Typography variant="h6" color="primary" fontWeight="bold">
                          ₹{item.price}
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                        {item.name}
                      </Typography>
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {item.description}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button
                        fullWidth
                        variant={isSelected ? 'contained' : 'outlined'}
                        onClick={() => setSelectedProduct(item)}
                      >
                        {isSelected ? 'Selected' : 'Select Product'}
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Grid>

        {/* Order Details Form */}
        <Grid item xs={12} md={5}>
          <Paper elevation={6} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              2. Complete Order Details
            </Typography>

            {selectedProduct ? (
              <Alert severity="info" sx={{ mb: 2 }}>
                Ordering: <strong>{selectedProduct.name}</strong> (₹{selectedProduct.price})
              </Alert>
            ) : (
              <Alert severity="warning" sx={{ mb: 2 }}>
                Click "Select Product" on a card to choose an item.
              </Alert>
            )}

            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                label="Customer / Order Name"
                name="orderName"
                value={details.orderName}
                onChange={handleChange}
                fullWidth
                size="small"
              />
              <TextField
                label="Delivery Location"
                name="orderLocation"
                value={details.orderLocation}
                onChange={handleChange}
                fullWidth
                size="small"
              />
              <TextField
                label="Payment Method (e.g., UPI, Cash)"
                name="orderPayment"
                value={details.orderPayment}
                onChange={handleChange}
                fullWidth
                size="small"
              />
              <TextField
                label="Contact Number"
                name="orderContact"
                type="number"
                value={details.orderContact}
                onChange={handleChange}
                fullWidth
                size="small"
              />
              <Button
                variant="contained"
                color="success"
                size="large"
                onClick={placeOrder}
                sx={{ mt: 1, borderRadius: 2 }}
              >
                Place Order
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartPage;
