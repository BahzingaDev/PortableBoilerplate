import React from 'react';

interface PrimaryButtonProps {
  label: string;
  onClick?: () => void;
}

export function PrimaryButton({ label, onClick }: PrimaryButtonProps) {
  return (
    <button type="button" className="btn btn-primary" onClick={onClick}>
      {label}
    </button>
  );
}
