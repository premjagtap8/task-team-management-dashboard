

"use client";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

export default function Button({
  loading,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className="
        w-full
        bg-blue-600
        hover:bg-blue-700
        disabled:bg-blue-400
        text-white
        font-semibold
        py-3
        rounded-lg
        transition
      "
    >
      {loading ? "Loading..." : children}
    </button>
  );
}