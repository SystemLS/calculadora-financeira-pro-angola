export interface FinancialChartData {
  month: number;
  total: number;
}

export interface FinancialTableData {
  month: number;
  contribution: number;
  interest: number;
  total: number;
}

export interface LoanChartData {
  year: string;
  principal: number;
  interest: number;
}

export interface LoanTableData {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}
