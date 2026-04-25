import { useState, type FormEvent } from 'react';

interface Props {
  onSearch: (branchCode: string, accountNo: string) => void;
}

export default function SearchForm({ onSearch }: Props) {
  const [branchCode, setBranchCode] = useState('');
  const [accountNo, setAccountNo] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(branchCode.trim(), accountNo.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <label style={{ width: '100px', fontWeight: 'bold' }}>部店コード</label>
        <input
          value={branchCode}
          onChange={(e) => setBranchCode(e.target.value)}
          placeholder="例: 001"
          style={{ flex: 1, padding: '8px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <label style={{ width: '100px', fontWeight: 'bold' }}>口座番号</label>
        <input
          value={accountNo}
          onChange={(e) => setAccountNo(e.target.value)}
          placeholder="例: 1234567"
          style={{ flex: 1, padding: '8px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="submit"
          style={{ padding: '8px 24px', fontSize: '16px', backgroundColor: '#1a73e8', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          検索
        </button>
      </div>
    </form>
  );
}
