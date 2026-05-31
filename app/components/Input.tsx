


"use client";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
};

export default function Input({ error, ...props }: InputProps) {
  return (
    <div className="w-full">
      <input
        {...props}
        className="
          w-full
          border border-gray-300
          p-3
          rounded-lg
          text-sm sm:text-base
          focus:outline-none
          focus:ring-2 focus:ring-blue-500
        "
      />

      {error && (
        <p className="text-red-500 text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}