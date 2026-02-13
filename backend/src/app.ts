import express, {Application, Request, Response, NextFunction} from 'express';
import 'express-async-errors';
import { errorHandler } from './utils/errorHandler';
import apiRoutes from '/routes';

const app: Application = express();

//CORS Middleware
app.use((req: Request, res: Response, next: NextFunction) => {
    res.header('Acess-Control-Allow-Origin', '*');
    res.header('Acess-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
    res.header('Acess-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type,, Accept, Authorization');
    next();
});

app.use('/api', apiRoutes);

app.use(errorHandler);

export default app;

