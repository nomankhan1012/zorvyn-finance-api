import { FinancialRecord, sequelize } from '@/models';
import { SummaryResult } from '../../types';

export class DashboardService {
  static async getSummary(): Promise<SummaryResult> {
    const records = await FinancialRecord.findAll({
      attributes: [
        'type',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
      ],
      group: ['type'],
    });

    const summary: SummaryResult = {
      income: 0,
      expenses: 0,
      netBalance: 0,
    };

    records.forEach((record) => {
      const total = parseFloat(record.get('total') as string);
      if (record.type === 'income') summary.income = total;
      if (record.type === 'expense') summary.expenses = total;
    });

    summary.netBalance = summary.income - summary.expenses;
    return summary;
  }

  static async getCategoryBreakdown() {
    const data = await FinancialRecord.findAll({
      attributes: [
        'type',
        'category',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
      ],
      group: ['type', 'category'],
      order: [[sequelize.literal('total'), 'DESC']],
    });

    return data;
  }

  static async getTrends() {
    const trends = await FinancialRecord.findAll({
      attributes: [
        [sequelize.fn('date_trunc', 'month', sequelize.col('date')), 'month'],
        'type',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
      ],
      group: [sequelize.fn('date_trunc', 'month', sequelize.col('date')), 'type'],
      order: [[sequelize.fn('date_trunc', 'month', sequelize.col('date')), 'ASC']],
    });

    return trends;
  }

  static async getRecentActivity(limit = 10) {
    return FinancialRecord.findAll({
      limit,
      order: [['created_at', 'DESC']],
    });
  }
}

export default DashboardService;
