// Date formatting utilities
export const formatDate = (date?: string | Date): string => {
  if (!date) return 'Not specified';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatDateShort = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatDateInput = (date: string | Date): string => {
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

// Currency formatting
export const formatCurrency = (amount?: number, currency: string = 'USD'): string => {
  if (amount === undefined || amount === null) return 'Not specified';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Number formatting
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

// Duration formatting
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

// Duration formatting for string inputs (handles various formats)
export const formatDurationString = (duration: string | number): string => {
  if (typeof duration === 'number') {
    return formatDuration(duration);
  }

  if (!duration) return 'Not specified';

  // If it's already formatted (contains 'h' or 'm'), return as is
  if (duration.includes('h') || duration.includes('m') || duration.includes('min')) {
    return duration;
  }

  // Try to parse as minutes
  const minutes = parseInt(duration, 10);
  if (!isNaN(minutes)) {
    return formatDuration(minutes);
  }

  // Return as is if we can't parse it
  return duration;
};

// Progress formatting
export const formatProgress = (progress: number): string => {
  return `${Math.round(progress)}%`;
};

// File size formatting
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Text truncation
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Capitalize first letter
export const capitalize = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// Format plan status
export const formatPlanStatus = (status: string): string => {
  switch (status) {
    case 'draft':
      return 'Draft';
    case 'processing':
      return 'Processing';
    case 'completed':
      return 'Completed';
    case 'failed':
      return 'Failed';
    default:
      return capitalize(status);
  }
};

// Format traveler count
export const formatTravelerCount = (count?: number): string => {
  if (!count) return 'Not specified';
  if (count === 1) return '1 traveler';
  return `${count} travelers`;
};

// Format destination list
export const formatDestinations = (destinations?: string[]): string => {
  if (!destinations || destinations.length === 0) return 'Not specified';
  if (destinations.length === 1) return destinations[0];
  if (destinations.length === 2) return destinations.join(' and ');

  const last = destinations[destinations.length - 1];
  const rest = destinations.slice(0, -1);
  return rest.join(', ') + ', and ' + last;
};

// Format time ago
export const formatTimeAgo = (date: string | Date): string => {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)}mo ago`;
  return `${Math.floor(diffInSeconds / 31536000)}y ago`;
};

// Enhanced time formatting utilities
export const formatTime = (dateTimeString: string | Date): string => {
  try {
    const date = new Date(dateTimeString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return typeof dateTimeString === 'string' ? dateTimeString : 'Invalid time';
  }
};

export const formatTime24 = (dateTimeString: string | Date): string => {
  try {
    const date = new Date(dateTimeString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } catch {
    return typeof dateTimeString === 'string' ? dateTimeString : 'Invalid time';
  }
};

export const formatDateTime = (dateTimeString: string | Date): string => {
  try {
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return typeof dateTimeString === 'string' ? dateTimeString : 'Invalid date/time';
  }
};

export const formatDateRange = (startDate: string | Date, endDate: string | Date): string => {
  try {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    const startFormatted = start.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
    
    const endFormatted = end.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    
    return `${startFormatted} - ${endFormatted}`;
  } catch {
    return 'Invalid date range';
  }
};

// Weather condition utilities
export const getWeatherIcon = (condition?: string): string => {
  if (!condition) return '🌤️';
  
  const conditionLower = condition.toLowerCase();
  
  if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
    return '☀️';
  } else if (conditionLower.includes('partly cloudy') || conditionLower.includes('partly cloud')) {
    return '⛅';
  } else if (conditionLower.includes('cloud')) {
    return '☁️';
  } else if (conditionLower.includes('rain') || conditionLower.includes('shower')) {
    return '🌧️';
  } else if (conditionLower.includes('storm') || conditionLower.includes('thunder')) {
    return '⛈️';
  } else if (conditionLower.includes('snow')) {
    return '❄️';
  } else if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
    return '🌫️';
  } else if (conditionLower.includes('wind')) {
    return '💨';
  } else if (conditionLower.includes('hot')) {
    return '🌡️';
  } else if (conditionLower.includes('cold')) {
    return '🥶';
  }
  
  return '🌤️';
};

export const getWeatherIconSvg = (condition?: string): string => {
  if (!condition) return 'sun';
  
  const conditionLower = condition.toLowerCase();
  
  if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
    return 'sun';
  } else if (conditionLower.includes('partly cloudy') || conditionLower.includes('partly cloud')) {
    return 'cloud-sun';
  } else if (conditionLower.includes('cloud')) {
    return 'cloud';
  } else if (conditionLower.includes('rain') || conditionLower.includes('shower')) {
    return 'cloud-rain';
  } else if (conditionLower.includes('storm') || conditionLower.includes('thunder')) {
    return 'cloud-lightning';
  } else if (conditionLower.includes('snow')) {
    return 'cloud-snow';
  } else if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
    return 'cloud-fog';
  } else if (conditionLower.includes('wind')) {
    return 'wind';
  }
  
  return 'sun';
};

// Status indicator utilities
export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'selected':
    case 'confirmed':
    case 'booked':
      return 'green';
    case 'pending':
    case 'processing':
      return 'yellow';
    case 'cancelled':
    case 'failed':
      return 'red';
    case 'available':
    case 'draft':
      return 'blue';
    default:
      return 'gray';
  }
};

export const getStatusIcon = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'selected':
    case 'confirmed':
    case 'booked':
      return 'check-circle';
    case 'pending':
    case 'processing':
      return 'clock';
    case 'cancelled':
    case 'failed':
      return 'x-circle';
    case 'available':
      return 'plus-circle';
    default:
      return 'circle';
  }
};

// Cost breakdown utilities
export const formatCostBreakdown = (costs: { [key: string]: number }, currency: string = 'USD'): string => {
  const total = Object.values(costs).reduce((sum, cost) => sum + cost, 0);
  const breakdown = Object.entries(costs)
    .map(([key, value]) => `${key}: ${formatCurrency(value, currency)}`)
    .join(', ');
  
  return `${breakdown} (Total: ${formatCurrency(total, currency)})`;
};

export const calculateNights = (checkIn: string | Date, checkOut: string | Date): number => {
  try {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const diffTime = checkOutDate.getTime() - checkInDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  } catch {
    return 0;
  }
};

// Rating utilities
export const formatRating = (rating: number): string => {
  return `${rating.toFixed(1)} ⭐`;
};

export const getRatingColor = (rating: number): string => {
  if (rating >= 4.5) return 'green';
  if (rating >= 4.0) return 'yellow';
  if (rating >= 3.0) return 'orange';
  return 'red';
};
