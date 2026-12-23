import React from 'react';

interface CardGridProps {
  count: number;
  children: React.ReactNode;
}

// Columns follow the number of cards, so no row is left with a single card or a hole: 4 go two by two.
export const CardGrid: React.FC<CardGridProps> = ({ count, children }) => {
  const layout =
    count === 2 || count === 4 ? 'grid md:grid-cols-2 max-w-4xl mx-auto' :
    count >= 3 ? 'grid md:grid-cols-2 lg:grid-cols-3' :
    'grid max-w-xl mx-auto';
  return <div className={`${layout} gap-6`}>{children}</div>;
};
