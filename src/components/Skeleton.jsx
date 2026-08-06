import React from 'react';

export function Skeleton({ width, height = 16, borderRadius, className = '', style = {} }) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{
        width: width || '100%',
        height,
        borderRadius: borderRadius || 'var(--radius-sm)',
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, gap = 8 }) {
  return (
    <div className="skeleton-text" aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{
            height: 14,
            width: i === lines - 1 ? '60%' : '100%',
            marginBottom: i < lines - 1 ? gap : 0,
          }}
        />
      ))}
    </div>
  );
}

export function TableRowSkeleton({ cols = 4 }) {
  return (
    <tr className="skeleton-row" aria-hidden="true">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={{ padding: 'var(--space-md) var(--space-lg)' }}>
          <Skeleton height={16} width={i === 0 ? 40 : undefined} />
        </td>
      ))}
    </tr>
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }) {
  return (
    <tbody>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRowSkeleton key={i} cols={cols} />
      ))}
    </tbody>
  );
}

export function CardSkeleton() {
  return (
    <div className="card" aria-hidden="true">
      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <Skeleton height={24} width="40%" />
        <SkeletonText lines={2} />
        <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)' }}>
          <Skeleton height={36} width={100} borderRadius="var(--radius-md)" />
          <Skeleton height={36} width={100} borderRadius="var(--radius-md)" />
        </div>
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="card" aria-hidden="true" style={{ maxWidth: 640 }}>
      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        <div>
          <Skeleton height={14} width={120} style={{ marginBottom: 8 }} />
          <Skeleton height={40} borderRadius="var(--radius-md)" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
          <div>
            <Skeleton height={14} width={120} style={{ marginBottom: 8 }} />
            <Skeleton height={40} borderRadius="var(--radius-md)" />
          </div>
          <div>
            <Skeleton height={14} width={120} style={{ marginBottom: 8 }} />
            <Skeleton height={40} borderRadius="var(--radius-md)" />
          </div>
        </div>
        <Skeleton height={40} width={140} borderRadius="var(--radius-md)" />
      </div>
    </div>
  );
}
