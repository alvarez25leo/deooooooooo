import React from "react";

interface ErrorMessageProps {
  message?: string;
  className?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, className }) => {
  if (!message) return null;

  return (
    <div
      aria-live="polite"
      className={`p-1 relative flex flex-col gap-1.5 text-base text-[#F57B87] ${className || ""}`}
      role="alert"
    >
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;
