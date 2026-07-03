import React from 'react';

export function MobileHeader() {
  return (
    <header className="mobile-header d-flex align-items-center justify-content-between mb-3">
      <div className="fw-bold">Portable Boilerplate</div>
      <button className="btn btn-outline-secondary btn-sm">Menu</button>
    </header>
  );
}
