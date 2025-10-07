import { ReactNode } from 'react';

interface TableProps<T> {
  columns: Array<{ key: keyof T | string; header: string; render?: (row: T) => ReactNode }>;
  data: T[];
  emptyText?: string;
}

export default function Table<T>({ columns, data, emptyText = 'No data' }: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-md border border-gray-200 bg-white">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {data.length === 0 && (
            <tr>
              <td className="px-4 py-6 text-center text-sm text-gray-500" colSpan={columns.length}>
                {emptyText}
              </td>
            </tr>
          )}
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              {columns.map((col) => (
                <td key={String(col.key)} className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                  {col.render ? col.render(row) : (row as any)[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
