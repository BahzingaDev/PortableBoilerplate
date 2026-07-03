import React from 'react';

export function AboutPage() {
  return (
    <section className="page page-about py-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h2>About this Boilerplate</h2>
          <p>This starter is designed for full-stack portable web apps with an easy path to Capacitor mobile porting.</p>
          <ul>
            <li>React + TypeScript frontend</li>
            <li>Modular shared components and layout separation</li>
            <li>Desktop/mobile stylesheet organization</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
