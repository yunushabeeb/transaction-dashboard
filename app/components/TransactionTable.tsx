import { TransactionType } from '../types';

const tableColumns = ['ID', 'Amount', 'Type', 'Status', 'Date'];

const TransactionTable = ({ data }: { data: TransactionType[] }) => {
  if (data.length === 0) {
    return <p>No transaction record found. Try again later.</p>;
  }

  return (
    <>
      <table className="w-1/2 mx-auto border">
        <tr>
          <thead>
            {tableColumns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </thead>

          <tbody>
            {data.map((transaction: TransactionType) => (
              <tr key={transaction.id}>
                {tableColumns
                  .filter((col: string) => col !== 'ID')
                  .map((col: string) => (
                    <td className="px-2 py-3" key={col}>
                      {transaction[col.toLowerCase()]}
                    </td>
                  ))}
              </tr>
            ))}
          </tbody>
        </tr>
      </table>
    </>
  );
};

export default TransactionTable;
