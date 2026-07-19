import React from 'react';
import styles from './Input.module.css';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  fullWidth = false,
  startIcon,
  endIcon,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = Boolean(error);

  const inputClasses = [
    styles.input,
    hasError ? styles.error : '',
    startIcon ? styles.withStartIcon : '',
    endIcon ? styles.withEndIcon : '',
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`${styles.container} ${fullWidth ? styles.fullWidth : ''}`}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.inputWrapper}>
        {hasError && props.placeholder && (
          <span className={styles.errorBadge}>{props.placeholder}</span>
        )}
        {startIcon && <div className={styles.startIcon}>{startIcon}</div>}
        <input id={inputId} className={inputClasses} {...props} />
        {hasError && (
          <span className={styles.errorIcon} aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="7" x2="12" y2="13" />
              <line x1="12" y1="16.5" x2="12" y2="16.51" />
            </svg>
          </span>
        )}
        {endIcon && <div className={styles.endIcon}>{endIcon}</div>}
      </div>
      {error && <div className={styles.errorText}>{error}</div>}
      {helperText && !error && (
        <div className={styles.helperText}>{helperText}</div>
      )}
    </div>
  );
};
