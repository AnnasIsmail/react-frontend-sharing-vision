import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { 
  Box, 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Button,
  ButtonGroup
} from '@mui/material';
import { Article, List, Add, Preview as PreviewIcon } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import AllPosts from './components/AllPosts';
import AddNew from './components/AddNew';
import Preview from './components/Preview';
import EditArticle from './components/EditArticle';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const getCurrentTab = () => {
    switch (location.pathname) {
      case '/':
        return 0;
      case '/add':
        return 1;
      case '/preview':
        return 2;
      default:
        return 0;
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Article sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Sharing Vision - Article Management
          </Typography>
          <ButtonGroup variant="text" color="inherit">
            <Button
              startIcon={<List />}
              onClick={() => handleNavigation('/')}
              sx={{ 
                backgroundColor: getCurrentTab() === 0 ? 'rgba(255,255,255,0.1)' : 'transparent',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              All Posts
            </Button>
            <Button
              startIcon={<Add />}
              onClick={() => handleNavigation('/add')}
              sx={{ 
                backgroundColor: getCurrentTab() === 1 ? 'rgba(255,255,255,0.1)' : 'transparent',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Add New
            </Button>
            <Button
              startIcon={<PreviewIcon />}
              onClick={() => handleNavigation('/preview')}
              sx={{ 
                backgroundColor: getCurrentTab() === 2 ? 'rgba(255,255,255,0.1)' : 'transparent',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Preview
            </Button>
          </ButtonGroup>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          <Route path="/" element={<AllPosts />} />
          <Route path="/add" element={<AddNew />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/edit/:id" element={<EditArticle />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
