export const config = {
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000',
  
  ENV: process.env.REACT_APP_ENV || 'development',
  VERSION: process.env.REACT_APP_VERSION || '1.0.0',
  
  ITEMS_PER_PAGE: parseInt(process.env.REACT_APP_ITEMS_PER_PAGE) || 10,
  PREVIEW_ITEMS_PER_PAGE: parseInt(process.env.REACT_APP_PREVIEW_ITEMS_PER_PAGE) || 5,
  
  IS_DEVELOPMENT: process.env.REACT_APP_ENV === 'development',
  IS_PRODUCTION: process.env.REACT_APP_ENV === 'production',
  
  DEBUG_API: process.env.REACT_APP_DEBUG_API === 'true',
  DEBUG_MODE: process.env.NODE_ENV === 'development',
};

export const isDevelopment = () => config.IS_DEVELOPMENT;
export const isProduction = () => config.IS_PRODUCTION;
export const getApiUrl = () => config.API_BASE_URL;
export const getItemsPerPage = () => config.ITEMS_PER_PAGE;
export const getPreviewItemsPerPage = () => config.PREVIEW_ITEMS_PER_PAGE;

if (config.IS_DEVELOPMENT) {
  console.log('🔧 Environment Configuration:', {
    API_BASE_URL: config.API_BASE_URL,
    ENV: config.ENV,
    VERSION: config.VERSION,
    ITEMS_PER_PAGE: config.ITEMS_PER_PAGE,
    PREVIEW_ITEMS_PER_PAGE: config.PREVIEW_ITEMS_PER_PAGE,
    REACT_APP_ITEMS_PER_PAGE: process.env.REACT_APP_ITEMS_PER_PAGE,
    REACT_APP_PREVIEW_ITEMS_PER_PAGE: process.env.REACT_APP_PREVIEW_ITEMS_PER_PAGE,
  });
}
