import tripzipLogo from './tripzip-plane.svg';

interface TripZipPlaneLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  alt?: string;
}

export default function TripZipPlaneLogo({ 
  size = 'md', 
  className = '', 
  alt = 'TripZip' 
}: TripZipPlaneLogoProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  return (
    <img 
      src={tripzipLogo} 
      alt={alt} 
      className={`${sizeClasses[size]} ${className}`} 
    />
  );
}
