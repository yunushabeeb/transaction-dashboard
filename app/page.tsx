'use client';
import TransactionTable from './components/TransactionTable';
import TransactionSummary from './components/TransactionSummary';
import TableFilters from './components/TableFilters';
import { useEffect, useState } from 'react';
import { mockTransactions } from './utils/mockData';
import { TransactionType } from './types';

export default function Home() {
  // States
  const [tableData, setTableData] = useState<TransactionType[]>([]);

  // Fetch data on component load
  useEffect(() => {
    // Simulate api delay
    setTimeout(() => {
      setTableData(mockTransactions);
    }, 5000);
  }, []);

  return (
    <main>
      <TransactionSummary />
      <TableFilters />
      <TransactionTable data={tableData} />
    </main>
  );
}
