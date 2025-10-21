import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Typography,
  Button,
  Chip,
  Alert,
  CircularProgress,
  Pagination
} from '@mui/material';
import { Edit, Delete, Add, Restore } from '@mui/icons-material';
import { articleAPI } from '../services/api';
import { getItemsPerPage } from '../config/env';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function AllPosts() {
  const [tabValue, setTabValue] = useState(0);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  const itemsPerPage = getItemsPerPage();

  const fetchArticles = async (pageNum = 1) => {
    setLoading(true);
    setError(null);
    try {
      const offset = (pageNum - 1) * itemsPerPage;
      const statusMap = ['publish', 'draft', 'thrash'];
      const currentStatus = statusMap[tabValue];
      
      const response = await articleAPI.getArticlesByStatus(currentStatus, itemsPerPage, offset);
      const articlesData = response.data.data || [];
      const total = response.data.pagination.total;
      const totalPages = Math.ceil(total / itemsPerPage);
      
      setArticles(articlesData);
      setTotalPages(totalPages);
      
      if (articlesData.length === 0 && pageNum > 1 && totalPages > 0) {
        setPage(pageNum - 1);
      }
    } catch (err) {
      setError('Failed to fetch articles. Please check if backend is running.');
      console.error('Error fetching articles:', err);
    } finally {
      setLoading(false);
    }
  };

  const refreshArticles = async () => {
    await fetchArticles(page);
  };

  useEffect(() => {
    fetchArticles(page);
  }, [page, tabValue]);


  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to move this article to trash?')) {
      try {
        const article = articles.find(a => a.id === id);
        if (article) {
          await articleAPI.updateArticle(id, {
            title: article.title,
            content: article.content,
            category: article.category,
            status: 'thrash'
          });
          refreshArticles(); 
        }
      } catch (err) {
        setError('Failed to move article to trash');
        console.error('Error deleting article:', err);
      }
    }
  };

  const handleRestore = async (id) => {
    if (window.confirm('Are you sure you want to restore this article?')) {
      try {
        const article = articles.find(a => a.id === id);
        if (article) {
          await articleAPI.updateArticle(id, {
            title: article.title,
            content: article.content,
            category: article.category,
            status: 'draft'
          });
          refreshArticles(); 
        }
      } catch (err) {
        setError('Failed to restore article');
        console.error('Error restoring article:', err);
      }
    }
  };

  const handleAddNew = () => {
    navigate('/add');
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'publish': return 'success';
      case 'draft': return 'warning';
      case 'thrash': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          All Posts
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddNew}
        >
          Add New
        </Button>
      </Box>

      <Paper sx={{ width: '100%' }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="article tabs">
          <Tab label="Published" />
          <Tab label="Drafts" />
          <Tab label="Trashed" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <ArticleTable 
            articles={articles} 
            onEdit={handleEdit} 
            onDelete={handleDelete}
            onRestore={handleRestore}
            loading={loading}
            error={error}
            currentTab={tabValue}
          />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <ArticleTable 
            articles={articles} 
            onEdit={handleEdit} 
            onDelete={handleDelete}
            onRestore={handleRestore}
            loading={loading}
            error={error}
            currentTab={tabValue}
          />
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <ArticleTable 
            articles={articles} 
            onEdit={handleEdit} 
            onDelete={handleDelete}
            onRestore={handleRestore}
            loading={loading}
            error={error}
            currentTab={tabValue}
          />
        </TabPanel>
      </Paper>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            size="large"
          />
        </Box>
      )}
    </Box>
  );
}

function ArticleTable({ articles, onEdit, onDelete, onRestore, loading, error, currentTab }) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (articles.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          No articles found
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {articles.map((article) => (
            <TableRow key={article.id}>
              <TableCell>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                  {article.title}
                </Typography>
              </TableCell>
              <TableCell>{article.category}</TableCell>
              <TableCell>
                <Chip 
                  label={article.status} 
                  color={getStatusColor(article.status)}
                  size="small"
                />
              </TableCell>
              <TableCell align="center">
                <IconButton 
                  color="primary" 
                  onClick={() => onEdit(article.id)}
                  size="small"
                >
                  <Edit />
                </IconButton>
                {/* Show delete button only if not in Trashed tab */}
                {currentTab !== 2 && (
                  <IconButton 
                    color="error" 
                    onClick={() => onDelete(article.id)}
                    size="small"
                  >
                    <Delete />
                  </IconButton>
                )}
                {/* Show restore button only in Trashed tab */}
                {currentTab === 2 && (
                  <IconButton 
                    color="success" 
                    onClick={() => onRestore(article.id)}
                    size="small"
                    title="Restore article"
                  >
                    <Restore />
                  </IconButton>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function getStatusColor(status) {
  switch (status) {
    case 'publish': return 'success';
    case 'draft': return 'warning';
    case 'thrash': return 'error';
    default: return 'default';
  }
}

export default AllPosts;
