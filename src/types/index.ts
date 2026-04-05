export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface CreateRecordInput {
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  description?: string;
}

export interface UpdateRecordInput {
  amount?: number;
  type?: 'income' | 'expense';
  category?: string;
  date?: string;
  description?: string;
}

export interface RecordFilters {
  type?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
  sortBy?: string;
  order?: string;
}

export interface UpdateUserInput {
  name?: string;
  role_id?: number;
  status?: 'active' | 'inactive';
}

export interface JwtPayload {
  id: string;
  email: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  totalPages: number;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: unknown;
  meta?: PaginationMeta;
}

export interface SummaryResult {
  income: number;
  expenses: number;
  netBalance: number;
}
