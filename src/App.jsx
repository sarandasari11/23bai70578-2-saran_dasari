import { useState } from 'react'
import './App.css'
import {
  Container,
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  AppBar,
  Toolbar,
  Typography,
  Grid,
  TextField,
  Paper,
  Rating,
  Chip,
  Stack
} from '@mui/material'
import { ThumbUp, Settings, Favorite } from '@mui/icons-material'

function App() {
  const [liked, setLiked] = useState(false)
  const [rating, setRating] = useState(3)

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* AppBar Header */}
      <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
        <Toolbar>
          <Settings sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Material UI Sample App 23BAI70578
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        {/* Hero Section */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h3" component="h1" sx={{ mb: 2, fontWeight: 'bold' }}>
            Welcome to Material UI SARAN DASARI
          </Typography>
          <Typography variant="h6" sx={{ color: 'text.secondary', mb: 3 }}>
            A modern and beautiful sample webpage
          </Typography>
        </Box>

        {/* Sample Cards Grid */}
        {/* <Grid container spacing={3} sx={{ mb: 4 }}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                boxShadow: 2,
                '&:hover': { boxShadow: 8 }
              }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
                    Card {item}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                    This is a sample card component with Material UI styling.
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip label="React" size="small" />
                    <Chip label="MUI" size="small" color="primary" variant="outlined" />
                  </Stack>
                  <Typography variant="caption">
                    Rating: <Rating value={rating} readOnly size="small" />
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" color="primary">Learn More</Button>
                  <Button size="small">Explore</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid> */}

        {/* Form Section */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
            Contact Form
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Full Name"
              variant="outlined"
              fullWidth
              placeholder="Enter your name"
            />
            <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              type="email"
              placeholder="your@email.com"
            />
            <TextField
              label="Message"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              placeholder="Your message here..."
            />
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                How would you rate us?
              </Typography>
              <Rating
                value={rating}
                onChange={(event, newValue) => setRating(newValue)}
                size="large"
              />
            </Box>
            <Button
              variant="contained"
              size="large"
              onClick={() => setLiked(!liked)}
              startIcon={<Favorite sx={{ color: liked ? 'red' : 'inherit' }} />}
              sx={{ alignSelf: 'flex-start' }}
            >
              {liked ? 'Liked!' : 'Like Us'}
            </Button>
          </Box>
        </Paper>

        {/* Features Section */}
        <Paper sx={{ p: 3, bgcolor: '#e3f2fd' }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            Features
          </Typography>
          <Stack spacing={2}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <ThumbUp color="primary" />
              <Typography>Modern UI Components</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <ThumbUp color="primary" />
              <Typography>Responsive Design</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <ThumbUp color="primary" />
              <Typography>Easy to Customize</Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: '#1976d2', color: 'white', py: 3, mt: 4 }}>
        <Container>
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            © 2026 Material UI Sample App. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}

export default App
