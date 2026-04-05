import { Op, WhereOptions } from 'sequelize';
import { FinancialRecord, User } from '@/models';
import ApiError from '../../utils/ApiError';
import { CreateRecordInput, UpdateRecordInput, RecordFilters } from '../../types';

export class RecordsService {
  static async createRecord({ amount, type, category, date, description }: CreateRecordInput, userId: string) {
    return FinancialRecord.create({
      amount,
      type,
      category,
      date,
      description,
      created_by: userId,
    });
  }

  static async getAllRecords(filters: RecordFilters, page = 1, limit = 10) {
    const { type, category, startDate, endDate, sortBy = 'date', order = 'DESC' } = filters;
    const where: WhereOptions = {};

    if (type) (where as Record<string, unknown>).type = type;
    if (category) (where as Record<string, unknown>).category = category;
    if (startDate || endDate) {
      const dateFilter: Record<symbol, string> = {};
      if (startDate) dateFilter[Op.gte] = startDate;
      if (endDate) dateFilter[Op.lte] = endDate;
      (where as Record<string, unknown>).date = dateFilter;
    }

    const offset = (page - 1) * limit;
    const { count, rows } = await FinancialRecord.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortBy, order]],
      include: [{ model: User, as: 'creator', attributes: ['id', 'name'] }],
    });

    return {
      records: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    };
  }

  static async getRecordById(id: string) {
    const record = await FinancialRecord.findByPk(id, {
      include: [{ model: User, as: 'creator', attributes: ['id', 'name'] }],
    });
    if (!record) throw new ApiError(404, 'Record not found');
    return record;
  }

  static async updateRecord(id: string, { amount, type, category, date, description }: UpdateRecordInput) {
    const record = await FinancialRecord.findByPk(id);
    if (!record) throw new ApiError(404, 'Record not found');
    await record.update({ amount, type, category, date, description });
    return record;
  }

  static async deleteRecord(id: string) {
    const record = await FinancialRecord.findByPk(id);
    if (!record) throw new ApiError(404, 'Record not found');
    await record.destroy();
    return true;
  }
}

export default RecordsService;
