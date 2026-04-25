import { useState } from 'react';
import { AccountsApi, Configuration } from './generated';
import type { Account } from './generated';
import SearchForm from './components/SearchForm';
import ResultTable from './components/ResultTable';

const api = new AccountsApi(new Configuration({ basePath: '' }));

export default function App() {
  const [results, setResults] = useState<Account[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (branchCode: string, accountNo: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.searchAccounts({
        accountSearchRequest: {
          branchCode: branchCode || undefined,
          accountNo: accountNo || undefined,
        },
      });
      setResults(response.accounts);
    } catch {
      setError('検索中にエラーが発生しました。サーバーの状態を確認してください。');
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '640px', margin: '60px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: '24px' }}>口座検索</h1>
      <SearchForm onSearch={handleSearch} />
      {loading && <p style={{ color: '#888' }}>検索中...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && <ResultTable results={results} />}
    </div>
  );
}
