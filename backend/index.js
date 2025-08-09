import express from 'express';
import carRoutes from './routes/carRoute.js';
import inspectionRoutes from './routes/inspectionRoutes.js';
import saleRoutes from './routes/saleRoutes.js';
import cors from 'cors';


const app = express();
app.use(express.json());
app.use(express.static('public'));
app.use(cors()); 
app.use('/storage', express.static('storage'));


app.use('/cars', carRoutes);
app.use('/inspection', inspectionRoutes);
app.use('/sales', saleRoutes);


app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.listen(3001, () => {
  console.log(`Server is  running on http://localhost:3001`);
});


