import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Grid
} from '@mui/material';
import { Save, Edit } from '@mui/icons-material';
import { articleAPI } from '../services/api';

function AddNew() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (status) => {
    if (!formData.title || !formData.content || !formData.category) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.title.length < 20) {
      setError('Title must be at least 20 characters');
      return;
    }

    if (formData.content.length < 200) {
      setError('Content must be at least 200 characters');
      return;
    }

    if (formData.category.length < 3) {
      setError('Category must be at least 3 characters');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await articleAPI.createArticle({
        ...formData,
        status: status
      });
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create article');
      console.error('Error creating article:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = () => handleSubmit('publish');
  const handleDraft = () => handleSubmit('draft');

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Add New Article
      </Typography>

      <Paper sx={{ p: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Article created successfully! Redirecting...
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter article title (minimum 20 characters)"
              helperText={`${formData.title.length}/20 characters minimum`}
              error={formData.title.length > 0 && formData.title.length < 20}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Enter category (minimum 3 characters)"
              helperText={`${formData.category.length}/3 characters minimum`}
              error={formData.category.length > 0 && formData.category.length < 3}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={8}
              label="Content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Enter article content (minimum 200 characters)"
              helperText={`${formData.content.length}/200 characters minimum`}
              error={formData.content.length > 0 && formData.content.length < 200}
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={handleDraft}
                disabled={loading}
                color="warning"
              >
                Save as Draft
              </Button>
              <Button
                variant="contained"
                startIcon={<Save />}
                onClick={handlePublish}
                disabled={loading}
                color="primary"
              >
                {loading ? <CircularProgress size={20} /> : 'Publish'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

export default AddNew;
