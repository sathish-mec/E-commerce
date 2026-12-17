import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Divider,
  Chip,
  Grid,
  CircularProgress,
} from '@mui/material';

const steps = ['Order Placed', 'Packed', 'Out for Delivery', 'Delivered'];

const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrderDetails = () => {
    setLoading(true);
    axios
      .get(`http://localhost:5000/cart/${orderId}`)
      .then((res) => {
        setOrder(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (orderId) {
      fetchOrderDetails();
    }
  }, [orderId]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!order) {
    return (
      <Container maxWidth="sm" sx={{ py: 6, textAlign: 'center' }}>
        <Typography variant="h6" color="error" gutterBottom>
          Order not found!
        </Typography>
        <Button variant="contained" onClick={() => navigate('/cart')}>
          Back to Cart
        </Button>
      </Container>
    );
  }

  // Match current status string to Stepper index
  const activeStep = steps.indexOf(order.status) !== -1 ? steps.indexOf(order.status) : 0;

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Order Tracking
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Order ID: {order._id}
            </Typography>
          </Box>
          <Chip
            label={order.status}
            color={order.status === 'Delivered' ? 'success' : 'primary'}
            sx={{ fontWeight: 'bold', fontSize: '0.9rem', px: 1 }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Order Status Stepper */}
        <Box sx={{ width: '100%', my: 4 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Product & Delivery Summary */}
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              PRODUCT DETAILS
            </Typography>
            <Typography variant="h6" fontWeight="bold">
              {order.productName}
            </Typography>
            <Typography variant="body1" color="primary" fontWeight="bold">
              ₹{order.productPrice}
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              {order.productDescription}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              DELIVERY DETAILS
            </Typography>
            <Typography variant="body1">
              <strong>Customer:</strong> {order.orderName}
            </Typography>
            <Typography variant="body1">
              <strong>Location:</strong> {order.orderLocation}
            </Typography>
            <Typography variant="body1">
              <strong>Contact:</strong> {order.orderContact}
            </Typography>
            <Typography variant="body1">
              <strong>Payment:</strong> {order.orderPayment}
            </Typography>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box display="flex" justifyContent="space-between" mt={4}>
          <Button variant="outlined" onClick={() => navigate('/cart')}>
            Place Another Order
          </Button>
          <Button variant="contained" onClick={fetchOrderDetails}>
            Refresh Status
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default OrderTrackingPage;
