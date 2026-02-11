import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'md',
  className = '',
  children,
  disabled,
  ...props
}) => {
  const baseClass =
    'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-synapse-border-focus focus:ring-offset-synapse-background active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100';

  const variants = {
    // Primary/filled
    default:
      'bg-synapse-primary text-synapse-text-inverse hover:bg-synapse-primary-hover active:bg-synapse-primary-active shadow-synapse-sm hover:shadow-synapse-md',
    // Outline
    outline:
      'border border-synapse-border bg-synapse-surface text-synapse-text-primary hover:bg-synapse-surface-hover hover:border-synapse-border-hover active:bg-synapse-surface-active',
    // Ghost
    ghost:
      'text-synapse-text-secondary hover:bg-synapse-surface-hover hover:text-synapse-text-primary active:bg-synapse-surface-active',
  } as const;

  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-synapse-sm gap-1.5',
    md: 'px-4 py-2 text-sm rounded-synapse gap-2',
    lg: 'px-6 py-3 text-base rounded-synapse-lg gap-2.5',
    icon: 'p-2 rounded-synapse',
  } as const;

  const classes = `${baseClass} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
};
