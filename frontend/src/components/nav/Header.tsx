import React from 'react';

export function Header() {
  return (
    <header className="site-header d-flex align-items-center justify-content-between mb-4">
      <div>
        <a className="navbar-brand fw-bold" href="#">
          Portable Boilerplate
        </a>
      </div>
      <nav>
        <a className="nav-link d-inline-block me-3" href="#home">Home</a>
        <a className="nav-link d-inline-block" href="#about">About</a>
      </nav>
    </header>
  );
}
