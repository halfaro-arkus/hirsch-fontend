export const config = {
  API_BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5127/api',
  SIGNALR_HUB_URL: process.env.REACT_APP_SIGNALR_URL || 'http://localhost:5127/hubs/favorites',
  APP_NAME: 'Hirsch Frontend',
  VERSION: '1.0.0'
};
