import { ReactNode } from 'react';

interface Props {
  title: string;
  value: ReactNode;
  icon?: ReactNode;
}

export default function StatCard({ title, value, icon }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div>
        <div className="text-sm text-gray-500">{title}</div>
        <div className="mt-1 text-2xl font-semibold text-gray-800">{value}</div>
      </div>
      {icon && <div className="text-primary-600">{icon}</div>}
    </div>
  );
}
