import { useState } from 'react';

interface AvatarProps {
  name: string;
  src?: string;
  initials?: string;
  size?: 'small' | 'medium' | 'large';
  status?: 'online' | 'away' | 'busy' | 'offline';
  className?: string;
}

function getInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('');
}

export function Avatar({
  name,
  src,
  initials,
  size = 'medium',
  status,
  className,
}: AvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <span className={`avatar avatar-${size} ${className ?? ''}`} title={name}>
      {src && !imageFailed ? (
        <img src={src} alt="" onError={() => setImageFailed(true)} />
      ) : (
        <span className="avatar-initials" aria-hidden="true">{initials ?? getInitials(name)}</span>
      )}
      <span className="a11y-visually-hidden">{name}</span>
      {status && <span className={`avatar-status avatar-status-${status}`} aria-label={status} />}
    </span>
  );
}
