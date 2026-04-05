import { Response } from 'express';
import { AuthRequest } from '../../middlewares/authenticate';
import RecordsService from './records.service';
import sendResponse from '../../utils/response';
import asyncHandler from '../../utils/asyncHandler';
import { RecordFilters, CreateRecordInput, UpdateRecordInput } from '../../types';

export class RecordsController {
  static createRecord = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { amount, type, category, date, description }: CreateRecordInput = req.body;
    const record = await RecordsService.createRecord({ amount, type, category, date, description }, req.user!.id);
    sendResponse(res, 201, 'Record created', record);
  });

  static getAllRecords = asyncHandler(async (req: AuthRequest, res: Response) => {
    const filters: RecordFilters = {
      type: req.query.type as string,
      category: req.query.category as string,
      startDate: req.query.startDate as string,
      endDate: req.query.endDate as string,
      sortBy: req.query.sortBy as string,
      order: req.query.order as string,
    };
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const result = await RecordsService.getAllRecords(filters, page, limit);
    sendResponse(res, 200, 'Records retrieved', result.records, {
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  });

  static getRecordById = asyncHandler(async (req: AuthRequest, res: Response) => {
    const record = await RecordsService.getRecordById(req.params.id);
    sendResponse(res, 200, 'Record retrieved', record);
  });

  static updateRecord = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { amount, type, category, date, description }: UpdateRecordInput = req.body;
    const record = await RecordsService.updateRecord(id, { amount, type, category, date, description });
    sendResponse(res, 200, 'Record updated', record);
  });

  static deleteRecord = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    await RecordsService.deleteRecord(id);
    sendResponse(res, 200, 'Record deleted');
  });
}

export default RecordsController;
