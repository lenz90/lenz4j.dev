"use client";

type PrintButtonProps = {
  label: string;
};

export function PrintButton({ label }: PrintButtonProps) {
  return (
    <button
      className="rounded-[6px] bg-blue-600 px-3 py-2 font-semibold text-white"
      onClick={() => window.print()}
      type="button"
    >
      {label}
    </button>
  );
}
