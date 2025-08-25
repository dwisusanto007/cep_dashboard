import React from 'react';

export default function AdminHome() {
  return (
    <section className="content">
      <div className="container-fluid">
        <div className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1 className="m-0">Dashboard</h1>
              </div>
            </div>
          </div>
        </div>
        {/* Info Boxes, Charts, etc. bisa dipindahkan ke sini jika perlu */}
        <div className="alert alert-info">Selamat datang di Admin Dashboard!</div>
      </div>
    </section>
  );
}
