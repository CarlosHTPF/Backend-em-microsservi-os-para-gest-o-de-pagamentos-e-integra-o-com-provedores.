import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import routes from './routes';

const app = express();

app.use(cors());

// app.use(express.json());

app.get('/', (_req, res) => {

  res.json({
    service: 'ApiGateway',
    status: 'online'
  });

});

app.use(routes);

app.listen(3000, () => {

  console.log(
    'API Gateway Online'
  );

});