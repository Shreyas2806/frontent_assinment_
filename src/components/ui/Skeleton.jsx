import React from 'react';

const Skeleton = ({ className = '', lines = 1, rounded = 'rounded-lg' }) => {
  if (lines === 1) {
    return <div className={`skeleton ${rounded} ${className}`} />;
  }
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`skeleton ${rounded} h-4 ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
        />
      ))}
    </div>
  );
};

export const CardSkeleton = () => (
  <div className="card p-6 space-y-4">
    <div className="flex items-center justify-between">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-8 w-8 rounded-lg" />
    </div>
    <Skeleton className="h-8 w-32" />
    <Skeleton className="h-3 w-20" />
  </div>
);

export const TableRowSkeleton = ({ rows = 5 }) => (
  <>
    {Array.from({ length: rows }).map((_, i) => (
      <tr key={i}>
        <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
        <td className="px-4 py-3"><Skeleton className="h-4 w-40" /></td>
        <td className="px-4 py-3"><Skeleton className="h-4 w-24 rounded-full" /></td>
        <td className="px-4 py-3"><Skeleton className="h-4 w-16 rounded-full" /></td>
        <td className="px-4 py-3 text-right"><Skeleton className="h-4 w-20 ml-auto" /></td>
      </tr>
    ))}
  </>
);

export default Skeleton;
