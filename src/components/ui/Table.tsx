import { ReactNode } from 'react';

interface TableProps {
  header: ReactNode;
  children: ReactNode;
}

export default function Table({ header, children }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          {header}
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {children}
        </tbody>
      </table>
    </div>
  );
}
