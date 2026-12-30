import express from 'express';
import sendResponse from '../utils/response.utils.js';
import morgan from 'morgan';
import noteRouter from '../routes/note.routes.js';
const app = express();
app.use(morgan('dev'));
app.use(express.json());
app.get('/api/health', (req, res) => {
sendResponse(res, 200, 'Server is healthy', { status: 'ok' })
});
app.use('/api/notes', noteRouter);
export default app;
