import React from "react";

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "label"
> & {
  type?: React.HTMLInputTypeAttribute;
  label: string;
  value?: string | number | readonly string[];
  error?: React.ReactNode;
};

function Input({
  type = "text",
  label,
  value,
  error,
  id,
  name,
  className = "",
  required,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const inputId =
    id ?? name ?? label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [ariaDescribedBy, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="mb-5">
      <label
        htmlFor={inputId}
        className="mb-2 block text-sm font-medium text-[#294453]"
      >
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="ml-1 text-[#d14d4d]">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>
      <input
        {...props}
        type={type}
        id={inputId}
        name={name}
        value={value}
        required={required}
        className={`block min-h-12 w-full rounded-xl border bg-[#fbfdfe] px-4 py-3 text-base text-[#1d3948] outline-none transition placeholder:text-[#96a5ad] focus:border-primary focus:bg-white focus:ring-4 focus:ring-[#0796da]/10 ${
          error
            ? "border-[#d14d4d] focus:border-[#d14d4d] focus:ring-[#d14d4d]/10"
            : "border-[#d8e3e9]"
        } ${className}`.trim()}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      {error ? (
        <span id={errorId} role="alert" className="mt-2 block text-sm text-[#b42318]">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export default Input;