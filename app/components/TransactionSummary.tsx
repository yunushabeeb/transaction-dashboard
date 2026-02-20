import React from 'react';

const summary = ['totalCredits', 'totalDebits', 'Net Balance'];
const TransactionSummary = ({
  totalCredits,
  totalDebits,
  netBalance,
}: {
  totalCredits: string;
  totalDebits: string;
  netBalance: string;
}) => {
  return (
    <div>
      {summary.map((title) => (
        <section key={title}>
          <h5>{title}</h5>

          <p></p>
        </section>
      ))}
    </div>
  );
};

export default TransactionSummary;
