import React from "react";

interface ErrorMessageProps {
  message?: string;
  className?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, className }) => {
  if (!message) return null;
  return (
    <div
      className={`p-1 relative flex flex-col gap-1.5 text-sm text-tiny text-danger ${className || ""}`}
      role="alert"
      aria-live="polite"
    >
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;