import { createProxyMiddleware } from 'http-proxy-middleware';

export const planosAtivosProxy =
  createProxyMiddleware({

    target: 'http://localhost:3003',

    changeOrigin: true,

    pathRewrite: (
      path
    ) => `/planosativos${path}`

  });