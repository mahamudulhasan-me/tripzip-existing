// Location service for detecting user's current location and mapping to country/city
export interface LocationData {
  country: string;
  city: string;
  cityWithCountryCode: string; // City name with country code (e.g., "Paris, FR")
  countryCode: string;
  latitude: number;
  longitude: number;
}

export interface GeolocationPosition {
  coords: {
    latitude: number;
    longitude: number;
  };
}

// Country mapping based on common locations (can be expanded)
const LOCATION_TO_COUNTRY_MAP: Record<string, string> = {
  AF: 'Afghanistan',
  AX: 'Åland Islands',
  AL: 'Albania',
  DZ: 'Algeria',
  AS: 'American Samoa',
  AD: 'Andorra',
  AO: 'Angola',
  AI: 'Anguilla',
  AQ: 'Antarctica',
  AG: 'Antigua and Barbuda',
  AR: 'Argentina',
  AM: 'Armenia',
  AW: 'Aruba',
  AU: 'Australia',
  AT: 'Austria',
  AZ: 'Azerbaijan',
  BS: 'Bahamas',
  BH: 'Bahrain',
  BD: 'Bangladesh',
  BB: 'Barbados',
  BY: 'Belarus',
  BE: 'Belgium',
  BZ: 'Belize',
  BJ: 'Benin',
  BM: 'Bermuda',
  BT: 'Bhutan',
  BO: 'Bolivia',
  BQ: 'Bonaire, Sint Eustatius and Saba',
  BA: 'Bosnia and Herzegovina',
  BW: 'Botswana',
  BV: 'Bouvet Island',
  BR: 'Brazil',
  IO: 'British Indian Ocean Territory',
  BN: 'Brunei Darussalam',
  BG: 'Bulgaria',
  BF: 'Burkina Faso',
  BI: 'Burundi',
  CV: 'Cabo Verde',
  KH: 'Cambodia',
  CM: 'Cameroon',
  CA: 'Canada',
  KY: 'Cayman Islands',
  CF: 'Central African Republic',
  TD: 'Chad',
  CL: 'Chile',
  CN: 'China',
  CX: 'Christmas Island',
  CC: 'Cocos (Keeling) Islands',
  CO: 'Colombia',
  KM: 'Comoros',
  CG: 'Congo',
  CD: 'Congo, Democratic Republic of the',
  CK: 'Cook Islands',
  CR: 'Costa Rica',
  CI: "Côte d'Ivoire",
  HR: 'Croatia',
  CU: 'Cuba',
  CW: 'Curaçao',
  CY: 'Cyprus',
  CZ: 'Czech Republic',
  DK: 'Denmark',
  DJ: 'Djibouti',
  DM: 'Dominica',
  DO: 'Dominican Republic',
  EC: 'Ecuador',
  EG: 'Egypt',
  SV: 'El Salvador',
  GQ: 'Equatorial Guinea',
  ER: 'Eritrea',
  EE: 'Estonia',
  SZ: 'Eswatini',
  ET: 'Ethiopia',
  FK: 'Falkland Islands (Malvinas)',
  FO: 'Faroe Islands',
  FJ: 'Fiji',
  FI: 'Finland',
  FR: 'France',
  GF: 'French Guiana',
  PF: 'French Polynesia',
  TF: 'French Southern Territories',
  GA: 'Gabon',
  GM: 'Gambia',
  GE: 'Georgia',
  DE: 'Germany',
  GH: 'Ghana',
  GI: 'Gibraltar',
  GR: 'Greece',
  GL: 'Greenland',
  GD: 'Grenada',
  GP: 'Guadeloupe',
  GU: 'Guam',
  GT: 'Guatemala',
  GG: 'Guernsey',
  GN: 'Guinea',
  GW: 'Guinea-Bissau',
  GY: 'Guyana',
  HT: 'Haiti',
  HM: 'Heard Island and McDonald Islands',
  VA: 'Holy See',
  HN: 'Honduras',
  HK: 'Hong Kong',
  HU: 'Hungary',
  IS: 'Iceland',
  IN: 'India',
  ID: 'Indonesia',
  IR: 'Iran',
  IQ: 'Iraq',
  IE: 'Ireland',
  IM: 'Isle of Man',
  IL: 'Israel',
  IT: 'Italy',
  JM: 'Jamaica',
  JP: 'Japan',
  JE: 'Jersey',
  JO: 'Jordan',
  KZ: 'Kazakhstan',
  KE: 'Kenya',
  KI: 'Kiribati',
  KP: 'North Korea',
  KR: 'South Korea',
  KW: 'Kuwait',
  KG: 'Kyrgyzstan',
  LA: "Lao People's Democratic Republic",
  LV: 'Latvia',
  LB: 'Lebanon',
  LS: 'Lesotho',
  LR: 'Liberia',
  LY: 'Libya',
  LI: 'Liechtenstein',
  LT: 'Lithuania',
  LU: 'Luxembourg',
  MO: 'Macao',
  MG: 'Madagascar',
  MW: 'Malawi',
  MY: 'Malaysia',
  MV: 'Maldives',
  ML: 'Mali',
  MT: 'Malta',
  MH: 'Marshall Islands',
  MQ: 'Martinique',
  MR: 'Mauritania',
  MU: 'Mauritius',
  YT: 'Mayotte',
  MX: 'Mexico',
  FM: 'Micronesia',
  MD: 'Moldova',
  MC: 'Monaco',
  MN: 'Mongolia',
  ME: 'Montenegro',
  MS: 'Montserrat',
  MA: 'Morocco',
  MZ: 'Mozambique',
  MM: 'Myanmar',
  NA: 'Namibia',
  NR: 'Nauru',
  NP: 'Nepal',
  NL: 'Netherlands',
  NC: 'New Caledonia',
  NZ: 'New Zealand',
  NI: 'Nicaragua',
  NE: 'Niger',
  NG: 'Nigeria',
  NU: 'Niue',
  NF: 'Norfolk Island',
  MK: 'North Macedonia',
  MP: 'Northern Mariana Islands',
  NO: 'Norway',
  OM: 'Oman',
  PK: 'Pakistan',
  PW: 'Palau',
  PS: 'Palestine, State of',
  PA: 'Panama',
  PG: 'Papua New Guinea',
  PY: 'Paraguay',
  PE: 'Peru',
  PH: 'Philippines',
  PN: 'Pitcairn',
  PL: 'Poland',
  PT: 'Portugal',
  PR: 'Puerto Rico',
  QA: 'Qatar',
  RE: 'Réunion',
  RO: 'Romania',
  RU: 'Russia',
  RW: 'Rwanda',
  BL: 'Saint Barthélemy',
  SH: 'Saint Helena, Ascension and Tristan da Cunha',
  KN: 'Saint Kitts and Nevis',
  LC: 'Saint Lucia',
  MF: 'Saint Martin (French part)',
  PM: 'Saint Pierre and Miquelon',
  VC: 'Saint Vincent and the Grenadines',
  WS: 'Samoa',
  SM: 'San Marino',
  ST: 'Sao Tome and Principe',
  SA: 'Saudi Arabia',
  SN: 'Senegal',
  RS: 'Serbia',
  SC: 'Seychelles',
  SL: 'Sierra Leone',
  SG: 'Singapore',
  SX: 'Sint Maarten (Dutch part)',
  SK: 'Slovakia',
  SI: 'Slovenia',
  SB: 'Solomon Islands',
  SO: 'Somalia',
  ZA: 'South Africa',
  GS: 'South Georgia and the South Sandwich Islands',
  SS: 'South Sudan',
  ES: 'Spain',
  LK: 'Sri Lanka',
  SD: 'Sudan',
  SR: 'Suriname',
  SJ: 'Svalbard and Jan Mayen',
  SE: 'Sweden',
  CH: 'Switzerland',
  SY: 'Syrian Arab Republic',
  TW: 'Taiwan',
  TJ: 'Tajikistan',
  TZ: 'Tanzania',
  TH: 'Thailand',
  TL: 'Timor-Leste',
  TG: 'Togo',
  TK: 'Tokelau',
  TO: 'Tonga',
  TT: 'Trinidad and Tobago',
  TN: 'Tunisia',
  TR: 'Turkey',
  TM: 'Turkmenistan',
  TC: 'Turks and Caicos Islands',
  TV: 'Tuvalu',
  UG: 'Uganda',
  UA: 'Ukraine',
  AE: 'United Arab Emirates',
  GB: 'United Kingdom',
  US: 'United States',
  UM: 'United States Minor Outlying Islands',
  UY: 'Uruguay',
  UZ: 'Uzbekistan',
  VU: 'Vanuatu',
  VE: 'Venezuela',
  VN: 'Vietnam',
  VG: 'Virgin Islands (British)',
  VI: 'Virgin Islands (U.S.)',
  WF: 'Wallis and Futuna',
  EH: 'Western Sahara',
  YE: 'Yemen',
  ZM: 'Zambia',
  ZW: 'Zimbabwe',
};

class LocationService {
  private static instance: LocationService;
  private cachedLocation: LocationData | null = null;

  private constructor() {}

  public static getInstance(): LocationService {
    if (!LocationService.instance) {
      LocationService.instance = new LocationService();
    }
    return LocationService.instance;
  }

  /**
   * Get user's current location using browser geolocation API
   */
  public async getCurrentLocation(): Promise<LocationData | null> {
    if (this.cachedLocation) {
      return this.cachedLocation;
    }

    try {
      // First try to get location from browser geolocation
      const position = await this.getBrowserLocation();
      if (position) {
        const locationData = await this.reverseGeocode(
          position.coords.latitude,
          position.coords.longitude
        );
        if (locationData) {
          this.cachedLocation = locationData;
          return locationData;
        }
      }
    } catch (error) {
      console.warn('Geolocation failed:', error);
    }

    // Fallback to IP-based location
    try {
      const ipLocation = await this.getLocationFromIP();
      if (ipLocation) {
        this.cachedLocation = ipLocation;
        return ipLocation;
      }
    } catch (error) {
      console.warn('IP location failed:', error);
    }

    return null;
  }

  /**
   * Get location using browser's geolocation API
   */
  private getBrowserLocation(): Promise<GeolocationPosition | null> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        console.info('Geolocation not supported, will use IP-based location');
        resolve(null);
        return;
      }

      const options = {
        enableHighAccuracy: false,
        timeout: 8000, // Reduced timeout to fall back to IP faster
        maximumAge: 300000, // 5 minutes
      };

      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => {
          // Log different error types for better debugging
          switch (error.code) {
            case error.PERMISSION_DENIED:
              console.info('User denied geolocation permission, using IP-based location');
              break;
            case error.POSITION_UNAVAILABLE:
              console.warn('Geolocation position unavailable, using IP-based location');
              break;
            case error.TIMEOUT:
              console.warn('Geolocation timeout, using IP-based location');
              break;
            default:
              console.warn('Geolocation error:', error.message, 'using IP-based location');
              break;
          }
          resolve(null);
        },
        options
      );
    });
  }

  /**
   * Reverse geocode coordinates to get country and city
   */
  private async reverseGeocode(lat: number, lng: number): Promise<LocationData | null> {
    try {
      // Using a free geocoding service (you might want to use a more reliable one)
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
      );
      
      if (!response.ok) {
        throw new Error('Geocoding request failed');
      }

      const data = await response.json();
      const country = LOCATION_TO_COUNTRY_MAP[data.countryCode] || data.countryName || '';
      const city = data.city || data.locality || data.principalSubdivision || '';
      const countryCode = data.countryCode || '';

      if (country && city) {
        return {
          country,
          city,
          cityWithCountryCode: countryCode ? `${city}, ${country}` : city,
          countryCode,
          latitude: lat,
          longitude: lng,
        };
      }
    } catch (error) {
      console.warn('Reverse geocoding failed:', error);
    }

    return null;
  }

  /**
   * Get location based on IP address (fallback method)
   */
  private async getLocationFromIP(): Promise<LocationData | null> {
    // Try multiple CORS-friendly IP location services
    const services = [
      {
        name: 'ipify + ipapi',
        getLocation: async () => {
          // First get IP from ipify (CORS-friendly)
          const ipResponse = await fetch('https://api.ipify.org?format=json');
          const ipData = await ipResponse.json();
          
          // Then get location data from ip-api (CORS-friendly)
          const locationResponse = await fetch(`http://ip-api.com/json/${ipData.ip}`);
          const locationData = await locationResponse.json();
          
          if (locationData.status === 'success') {
            const country = LOCATION_TO_COUNTRY_MAP[locationData.countryCode] || locationData.country || '';
            const city = locationData.city || locationData.regionName || '';
            const countryCode = locationData.countryCode || '';
            
            return {
              country,
              city,
              cityWithCountryCode: countryCode ? `${city}, ${country}` : city,
              countryCode,
              latitude: locationData.lat || 0,
              longitude: locationData.lon || 0,
            };
          }
          return null;
        }
      },
      {
        name: 'ipapi.co with JSONP fallback',
        getLocation: async () => {
          // Try with JSONP callback to bypass CORS
          // const response = await fetch('https://ipapi.co/json/?callback=?', {
          //   mode: 'no-cors'
          // });
          
          // Since we can't read the response in no-cors mode, 
          // we'll skip this approach for now
          return null;
        }
      },
      {
        name: 'fallback to timezone-based detection',
        getLocation: async () => {
          // Use timezone as a rough location indicator
          const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
          
          // Basic timezone to country mapping (can be expanded)
          const timezoneCountryMap: Record<string, { country: string; city: string }> = {
            'America/New_York': { country: 'United States', city: 'New York' },
            'America/Los_Angeles': { country: 'United States', city: 'Los Angeles' },
            'America/Chicago': { country: 'United States', city: 'Chicago' },
            'America/Denver': { country: 'United States', city: 'Denver' },
            'America/Toronto': { country: 'Canada', city: 'Toronto' },
            'America/Vancouver': { country: 'Canada', city: 'Vancouver' },
            'Europe/London': { country: 'United Kingdom', city: 'London' },
            'Europe/Paris': { country: 'France', city: 'Paris' },
            'Europe/Berlin': { country: 'Germany', city: 'Berlin' },
            'Europe/Rome': { country: 'Italy', city: 'Rome' },
            'Europe/Madrid': { country: 'Spain', city: 'Madrid' },
            'Europe/Amsterdam': { country: 'Netherlands', city: 'Amsterdam' },
            'Europe/Stockholm': { country: 'Sweden', city: 'Stockholm' },
            'Europe/Oslo': { country: 'Norway', city: 'Oslo' },
            'Europe/Copenhagen': { country: 'Denmark', city: 'Copenhagen' },
            'Europe/Helsinki': { country: 'Finland', city: 'Helsinki' },
            'Europe/Zurich': { country: 'Switzerland', city: 'Zurich' },
            'Europe/Vienna': { country: 'Austria', city: 'Vienna' },
            'Europe/Brussels': { country: 'Belgium', city: 'Brussels' },
            'Asia/Tokyo': { country: 'Japan', city: 'Tokyo' },
            'Asia/Shanghai': { country: 'China', city: 'Shanghai' },
            'Asia/Seoul': { country: 'South Korea', city: 'Seoul' },
            'Asia/Singapore': { country: 'Singapore', city: 'Singapore' },
            'Asia/Hong_Kong': { country: 'China', city: 'Hong Kong' },
            'Asia/Bangkok': { country: 'Thailand', city: 'Bangkok' },
            'Asia/Manila': { country: 'Philippines', city: 'Manila' },
            'Asia/Jakarta': { country: 'Indonesia', city: 'Jakarta' },
            'Asia/Kuala_Lumpur': { country: 'Malaysia', city: 'Kuala Lumpur' },
            'Asia/Kolkata': { country: 'India', city: 'Mumbai' },
            'Asia/Dubai': { country: 'United Arab Emirates', city: 'Dubai' },
            'Australia/Sydney': { country: 'Australia', city: 'Sydney' },
            'Australia/Melbourne': { country: 'Australia', city: 'Melbourne' },
            'Pacific/Auckland': { country: 'New Zealand', city: 'Auckland' },
            'America/Sao_Paulo': { country: 'Brazil', city: 'São Paulo' },
            'America/Mexico_City': { country: 'Mexico', city: 'Mexico City' },
            'America/Buenos_Aires': { country: 'Argentina', city: 'Buenos Aires' },
            'Africa/Cairo': { country: 'Egypt', city: 'Cairo' },
            'Africa/Johannesburg': { country: 'South Africa', city: 'Johannesburg' },
          };
          
          const location = timezoneCountryMap[timezone];
          if (location) {
            // Get country code from reverse mapping
            const countryCode = Object.keys(LOCATION_TO_COUNTRY_MAP).find(
              key => LOCATION_TO_COUNTRY_MAP[key] === location.country
            ) || '';
            
            return {
              country: location.country,
              city: location.city,
              cityWithCountryCode: countryCode ? `${location.city}, ${countryCode}` : location.city,
              countryCode,
              latitude: 0,
              longitude: 0,
            };
          }
          
          return null;
        }
      }
    ];

    // Try each service in order
    for (const service of services) {
      try {
        console.info(`Trying IP location service: ${service.name}`);
        const result = await service.getLocation();
        if (result && result.country && result.city) {
          console.info(`Successfully got location from ${service.name}:`, result);
          return result;
        }
      } catch (error) {
        console.warn(`${service.name} failed:`, error);
        continue;
      }
    }

    console.warn('All IP location services failed');
    return null;
  }

  /**
   * Clear cached location data
   */
  public clearCache(): void {
    this.cachedLocation = null;
  }

  /**
   * Get location with user permission prompt
   */
  public async getLocationWithPermission(): Promise<LocationData | null> {
    // Clear cache to force fresh location request
    this.clearCache();
    
    try {
      const location = await this.getCurrentLocation();
      return location;
    } catch (error) {
      console.error('Failed to get location:', error);
      return null;
    }
  }
}

export const locationService = LocationService.getInstance();
