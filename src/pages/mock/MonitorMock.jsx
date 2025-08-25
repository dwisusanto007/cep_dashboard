import React, { useState } from 'react';

const sampleTours = [
  { id: 'T1', name: 'Tour 1', rider: 'Rider A', status: 'IN_PROGRESS', stops: 6 },
  { id: 'T2', name: 'Tour 2', rider: 'Rider B', status: 'PENDING', stops: 4 },
];

export default function MonitorMock() {
  const [tours] = useState(sampleTours);
  const [selected, setSelected] = useState(tours[0]);

  return (
    <div className="row">
      <div className="col-md-3">
        <div className="list-group">
          {tours.map(t => (
            <button key={t.id} type="button" className={`list-group-item list-group-item-action ${selected?.id === t.id ? 'active' : ''}`} onClick={() => setSelected(t)}>
              <div className="d-flex w-100 justify-content-between">
                <h6 className="mb-1">{t.name}</h6>
                <small>{t.status}</small>
              </div>
              <small>Rider: {t.rider} • {t.stops} stops</small>
            </button>
          ))}
        </div>
      </div>

      <div className="col-md-6">
        <div className="card">
          <div className="card-header"><strong>Map (mock)</strong></div>
          <div className="card-body" style={{ height: 400, background: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="text-muted">Map placeholder — show tour polylines & pins here for presentation</div>
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card">
          <div className="card-header"><strong>Tour Detail</strong></div>
          <div className="card-body">
            {selected ? (
              <>
                <h5>{selected.name}</h5>
                <p><strong>Rider:</strong> {selected.rider}</p>
                <p><strong>Status:</strong> {selected.status}</p>
                <p><strong>Stops:</strong> {selected.stops}</p>
                <div className="mt-3">
                  <button className="btn btn-sm btn-primary mr-2">Refresh</button>
                  <button className="btn btn-sm btn-outline-secondary">Pause</button>
                </div>
              </>
            ) : <div className="text-muted">Select a tour</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
