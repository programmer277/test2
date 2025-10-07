import { InputHTMLAttributes } from 'react';

export default function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-600 ${className}`}
      {...props}
    />
  );
}
