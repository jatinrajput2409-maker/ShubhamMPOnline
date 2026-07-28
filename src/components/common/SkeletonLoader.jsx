import React from 'react';

export const ServiceCardSkeleton = () => (
  <div className="card glass-card h-100 border-0 p-4">
    <div className="d-flex align-items-center mb-3">
      <div className="skeleton rounded-3 me-3" style={{ width: '54px', height: '54px' }}></div>
      <div className="flex-grow-1">
        <div className="skeleton mb-2" style={{ width: '60%', height: '18px' }}></div>
        <div className="skeleton" style={{ width: '40%', height: '14px' }}></div>
      </div>
    </div>
    <div className="skeleton mb-2" style={{ width: '100%', height: '14px' }}></div>
    <div className="skeleton mb-4" style={{ width: '85%', height: '14px' }}></div>
    <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top">
      <div className="skeleton" style={{ width: '30%', height: '16px' }}></div>
      <div className="skeleton rounded-pill" style={{ width: '100px', height: '36px' }}></div>
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="table-responsive">
    <table className="table table-hover align-middle">
      <thead>
        <tr>
          {Array.from({ length: 5 }).map((_, i) => (
            <th key={i}><div className="skeleton" style={{ height: '20px' }}></div></th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, r) => (
          <tr key={r}>
            {Array.from({ length: 5 }).map((_, c) => (
              <td key={c}><div className="skeleton" style={{ height: '16px' }}></div></td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
