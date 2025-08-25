import React, { useState } from 'react';

export default function UploadOrder() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError('');
    if (!file) {
      setError('Pilih file CSV terlebih dahulu.');
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('http://localhost:5000/api/upload-order', {
        method: 'POST',
        headers: {
          'Authorization': 'INTERNAL'
        },
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
      } else {
        setError(data.error || 'Gagal upload order');
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Upload Order (CSV)</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input type="file" accept=".csv" className="form-control" onChange={handleFileChange} />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
      {result && (
        <div className="alert alert-success mt-3">
          <strong>Upload selesai!</strong><br />
          Total: {result.total} | Berhasil: {result.uploaded} | Gagal: {result.failed}
        </div>
      )}
      {error && (
        <div className="alert alert-danger mt-3">{error}</div>
      )}
    </div>
  );
}
