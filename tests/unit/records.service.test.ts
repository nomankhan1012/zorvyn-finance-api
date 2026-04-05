import RecordsService from '@/modules/records/records.service';
import { FinancialRecord } from '@/models';

jest.mock('@/models');

describe('RecordsService Unit Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createRecord', () => {
    it('should call FinancialRecord.create with correct data', async () => {
      const data = { 
        amount: 100, 
        type: 'income' as const, 
        category: 'Testing', 
        date: '2026-01-01' 
      };
      const userId = 'user-uuid';
      
      await RecordsService.createRecord(data, userId);
      
      expect(FinancialRecord.create).toHaveBeenCalledWith({
        ...data,
        created_by: userId
      });
    });
  });
});
