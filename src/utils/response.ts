import { Response } from 'express';
import { ApiResponse, PaginationMeta } from '../types';

export const sendResponse = (
  res: Response,
  statusCode: number,
  message: string,
  data: unknown = null,
  meta: PaginationMeta | null = null
) => {
  const response: ApiResponse = {
    success: statusCode >= 200 && statusCode < 300,
    message,
  };

  if (data !== null) response.data = data;
  if (meta) response.meta = meta;

  return res.status(statusCode).json(response);
};

export default sendResponse;
