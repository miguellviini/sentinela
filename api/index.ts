// Função serverless da Vercel: as rotas /api/* chegam aqui e são atendidas pelo NestJS (backend/dist).
import handler from '../backend/dist/vercel/handler';

export default handler;
