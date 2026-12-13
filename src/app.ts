import express, {Application, Request, Response} from "express" ;
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import carRoutes from './routes/cars';
import authRoutes from './routes/auth';
import { logger } from "./middleware/logging.middleware";
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from './middleware/error.middleware';

export const app: Application = express();
// cookies count as credentials, so the origin must be named exactly (not *)
app.use(cors({
    origin: env.corsOrigin,
    credentials: true,
}));
app.use(logger);
app.use(express.json());
app.use(cookieParser()); // fills req.cookies, needed by /auth/refresh and /auth/logout
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/v1/cars', carRoutes);
app.use('/api/v1/auth', authRoutes);


app.get("/ping", async (_req : Request, res: Response) => {
    res.json({
    message: "hello from Adriana"
    });
});

app.get('/bananas', async (_req : Request, res: Response) => {
    res.json({
    message: "this is bananas",
    });
});

app.get('/apples', async (_req : Request, res: Response) => {
    res.json({
    message: "this is apples",
    });
});

app.get('/oranges', async (_req : Request, res: Response) => {
    res.json({
    message: "this is oranges",
    });
});

app.use(errorHandler);

