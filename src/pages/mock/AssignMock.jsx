import React, { useState } from 'react';

const sampleOrders = new Array(8).fill(0).map((_, i) => ({
  id: `ORD-${1000 + i}`,
  address: `Customer ${i + 1} - Jalan Contoh ${i + 1}`,
  slot: { start: '09:00', end: '12:00' },
}));

const sampleRiders = [
  { id: 'R-1', name: 'Rider A', vehicle: 'MOTOR' },
  { id: 'R-2', name: 'Rider B', vehicle: 'VAN' },
  { id: 'R-3', name: 'Rider C', vehicle: 'TRUCK' },
];

export default function AssignMock() {
  const [unassigned, setUnassigned] = useState(sampleOrders);
  const [tours, setTours] = useState([
    { id: 'T1', name: 'Tour 1 (09-12)', rider: null, orders: [] },
    { id: 'T2', name: 'Tour 2 (13-16)', rider: null, orders: [] },
  ]);
  const [riders] = useState(sampleRiders);

  const onDragStart = (e, payload) => {
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
  };

  const onDropToTour = (e, tourId) => {
    e.preventDefault();
    const payload = JSON.parse(e.dataTransfer.getData('application/json'));
    if (payload.type === 'order') {
      setUnassigned(prev => prev.filter(o => o.id !== payload.order.id));
      setTours(prev => prev.map(t => (t.id === tourId ? { ...t, orders: [...t.orders, payload.order] } : t)));
    }
    if (payload.type === 'rider') {
      setTours(prev => prev.map(t => (t.id === tourId ? { ...t, rider: payload.rider } : t)));
    }
  };

  const onAllowDrop = (e) => e.preventDefault();

  const removeOrderFromTour = (tourId, orderId) => {
    setTours(prev => prev.map(t => t.id === tourId ? { ...t, orders: t.orders.filter(o => o.id !== orderId) } : t));
    const removed = tours.find(t => t.id === tourId)?.orders.find(o => o.id === orderId);
    if (removed) setUnassigned(prev => [removed, ...prev]);
  };

  return (
    <div className="row">
      <div className="col-md-3">
        <div className="card">
          <div className="card-header"><strong>Unassigned Orders</strong></div>
          <div className="card-body" style={{ minHeight: 300 }}>
            {unassigned.map(o => (
              <div key={o.id} className="border p-2 mb-2 bg-light" draggable onDragStart={(e) => onDragStart(e, { type: 'order', order: o })}>
                <strong>{o.id}</strong><div className="small">{o.address}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-md-6">
        <div className="d-flex justify-content-between mb-2">
          <h5>Tours</h5>
          <button className="btn btn-sm btn-outline-primary" onClick={() => setTours(prev => [...prev, { id: `T${prev.length + 1}`, name: `Tour ${prev.length + 1}`, rider: null, orders: [] } ])}>New Tour</button>
        </div>

        <div className="row">
          {tours.map(t => (
            <div key={t.id} className="col-md-6">
              <div className="card mb-3" onDragOver={onAllowDrop} onDrop={(e) => onDropToTour(e, t.id)}>
                <div className="card-header">
                  <strong>{t.name}</strong>
                  <div className="float-right small">{t.rider ? t.rider.name : 'No rider'}</div>
                </div>
                <div className="card-body" style={{ minHeight: 150 }}>
                  {t.orders.length === 0 && <div className="text-muted">Drop orders here</div>}
                  {t.orders.map(o => (
                    <div key={o.id} className="d-flex justify-content-between align-items-center border p-2 mb-2">
                      <div>
                        <strong>{o.id}</strong><div className="small">{o.address}</div>
                      </div>
                      <div>
                        <button className="btn btn-xs btn-danger btn-sm" onClick={() => removeOrderFromTour(t.id, o.id)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-md-3">
        <div className="card">
          <div className="card-header"><strong>Rider Pool</strong></div>
          <div className="card-body">
            {riders.map(r => (
              <div key={r.id} className="border p-2 mb-2 bg-white" draggable onDragStart={(e) => onDragStart(e, { type: 'rider', rider: r })}>
                <strong>{r.name}</strong>
                <div className="small">{r.vehicle}</div>
              </div>
            ))}
            <div className="mt-2 text-muted small">Drag rider to tour to assign</div>
          </div>
        </div>
      </div>
    </div>
  );
}
