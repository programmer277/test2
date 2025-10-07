import { InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, Props>(function Input({ label, error, className, ...rest }, ref) {
  return (
    <label className={clsx('block text-left', className)}>
      {label && <span className="mb-1 block text-sm text-gray-700">{label}</span>}
      <input
        ref={ref}
        className={clsx(
          'w-full rounded-md border bg-white px-3 py-2 text-sm outline-none transition',
          error ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-gray-300 focus:ring-2 focus:ring-primary-200'
        )}
        {...rest}
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
});

export default Input;
