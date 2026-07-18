import { createProxyMiddleware }
from 'http-proxy-middleware';

export const registrarPagamentoProxy =
  createProxyMiddleware({

    target: 'http://localhost:3002',

    changeOrigin: true,

    pathRewrite: {
      '^/': '/faturamento/pagamentos'
    }

  });