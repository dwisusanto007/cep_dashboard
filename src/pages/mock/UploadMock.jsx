import React, { useState } from 'react';

export default function UploadMock() {
  const [preview, setPreview] = useState([]);
  const [message, setMessage] = useState(null);

  const onFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target.result;
      const rows = text.split(/\r?\n/).filter(Boolean).slice(0, 10);
      const parsed = rows.map(r => r.split(','));
      setPreview(parsed);
      setMessage(null);
    };
    reader.readAsText(f);
  };

  const onValidate = () => {
    if (!preview.length) return setMessage({ type: 'warn', text: 'No data to validate' });
    const errors = preview.slice(1).map((r, i) => {
      if (!r[0] || !r[3]) return { row: i + 2, reason: 'missing required column' };
      return null;
    }).filter(Boolean);
    setMessage(errors.length ? { type: 'error', text: `${errors.length} rows invalid` } : { type: 'success', text: 'All rows valid (mock)' });
  };

  const onUpload = () => {
    if (!preview.length) return setMessage({ type: 'warn', text: 'No data to upload' });
    setMessage({ type: 'info', text: 'Uploading (mock)...' });
    setTimeout(() => {
      setMessage({ type: 'success', text: `Upload complete: ${preview.length - 1} orders processed (mock)` });
    }, 1000);
  };

  return (
    <div className="card">
      <div className="card-header"><h3 className="card-title">Upload Orders (Mock)</h3></div>
      <div className="card-body">
        <div className="mb-3">
          <input type="file" accept=".csv" onChange={onFile} className="form-control-file" />
        </div>

        {preview.length > 0 && (
          <>
            <div className="table-responsive">
              <table className="table table-sm table-bordered">
                <thead>
                  <tr>{preview[0].map((c, i) => <th key={i}>{c || `col${i}`}</th>)}</tr>
                </thead>
                <tbody>
                  {preview.slice(1).map((r, ri) => (
                    <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-2">
              <button className="btn btn-secondary mr-2" onClick={onValidate}>Validate (mock)</button>
              <button className="btn btn-primary" onClick={onUpload}>Upload (mock)</button>
            </div>
          </>
        )}

        {message && (
          <div className={`mt-3 alert ${message.type === 'error' ? 'alert-danger' : message.type === 'success' ? 'alert-success' : 'alert-info'}`} role="alert">
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
}
