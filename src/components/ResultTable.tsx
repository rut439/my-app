import type { Account } from '../types';
import type { CSSProperties } from 'react';

interface Props {
  results: Account[] | null;
}

export default function ResultTable({ results }: Props) {
  if (results === null) return null;

  if (results.length === 0) {
    return <p style={{ color: '#888' }}>該当するデータがありません</p>;
  }

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '16px' }}>
      <thead>
        <tr style={{ backgroundColor: '#f0f0f0' }}>
          <th style={thStyle}>部店コード</th>
          <th style={thStyle}>部店名</th>
          <th style={thStyle}>口座番号</th>
        </tr>
      </thead>
      <tbody>
        {results.map((account, index) => (
          <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa' }}>
            <td style={tdStyle}>{account.branchCode}</td>
            <td style={tdStyle}>{account.branchName}</td>
            <td style={tdStyle}>{account.accountNo}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const thStyle: CSSProperties = {
  padding: '10px 12px',
  textAlign: 'left',
  borderBottom: '2px solid #ccc',
};

const tdStyle: CSSProperties = {
  padding: '10px 12px',
  borderBottom: '1px solid #eee',
};
