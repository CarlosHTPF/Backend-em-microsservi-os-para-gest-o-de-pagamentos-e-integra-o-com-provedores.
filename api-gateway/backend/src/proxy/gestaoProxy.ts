import { createProxyMiddleware } from 'http-proxy-middleware';

export const gestaoProxy =
  createProxyMiddleware({

    target: 'http://localhost:3001',

    changeOrigin: true,

    pathRewrite: {
      '^/': '/gestao/'
    }

  });