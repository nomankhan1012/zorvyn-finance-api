import { Router } from 'express';
import DashboardController from './dashboard.controller';
import authenticate from '../../middlewares/authenticate';
import authorize from '../../middlewares/authorize';

const router = Router();

router.use(authenticate, authorize('analyst', 'admin'));

/**
 * @swagger
 * /dashboard/summary:
 *   get:
 *     tags: [Dashboard]
 *     summary: Total income, expenses and net balance
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Summary data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/summary', DashboardController.getSummary);

/**
 * @swagger
 * /dashboard/category-breakdown:
 *   get:
 *     tags: [Dashboard]
 *     summary: Totals grouped by category
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Category breakdown data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/category-breakdown', DashboardController.getCategoryBreakdown);

/**
 * @swagger
 * /dashboard/trends:
 *   get:
 *     tags: [Dashboard]
 *     summary: Monthly income/expense trends
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Trend data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/trends', DashboardController.getTrends);

/**
 * @swagger
 * /dashboard/recent-activity:
 *   get:
 *     tags: [Dashboard]
 *     summary: Last 10 records across the system
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recent activity data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/recent-activity', DashboardController.getRecentActivity);

export default router;
