import type {Response} from "express";
export default function sendResponse(res: Response, statusCode: number, message: string, data?: any): void {
  res.status(statusCode).json({
    status: statusCode,
    message,
    data: data || null,
  });
}