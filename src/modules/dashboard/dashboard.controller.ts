import { Response } from 'express';
import { AuthRequest } from '../../middlewares/authenticate';
import DashboardService from './dashboard.service';
import sendResponse from '../../utils/response';
import asyncHandler from '../../utils/asyncHandler';

export class DashboardController {
  static getSummary = asyncHandler(async (req: AuthRequest, res: Response) => {
    const summary = await DashboardService.getSummary();
    sendResponse(res, 200, 'Summary retrieved', summary);
  });

  static getCategoryBreakdown = asyncHandler(async (req: AuthRequest, res: Response) => {
    const breakdown = await DashboardService.getCategoryBreakdown();
    sendResponse(res, 200, 'Category breakdown retrieved', breakdown);
  });

  static getTrends = asyncHandler(async (req: AuthRequest, res: Response) => {
    const trends = await DashboardService.getTrends();
    sendResponse(res, 200, 'Trends retrieved', trends);
  });

  static getRecentActivity = asyncHandler(async (req: AuthRequest, res: Response) => {
    const recent = await DashboardService.getRecentActivity();
    sendResponse(res, 200, 'Recent activity retrieved', recent);
  });
}

export default DashboardController;
