import { COUNTRIES } from './countries';

// Cities with major airports organized by country for travel planning
export const CITIES_BY_COUNTRY: Record<string, string[]> = {
    'United States': [
      'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 
      'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Charlotte', 
      'San Francisco', 'Indianapolis', 'Seattle', 'Denver', 'Washington DC', 'Boston', 
      'Nashville', 'Baltimore', 'Oklahoma City', 'Louisville', 'Portland', 'Las Vegas', 
      'Milwaukee', 'Albuquerque', 'Tucson', 'Fresno', 'Sacramento', 'Kansas City', 
      'Atlanta', 'Colorado Springs', 'Raleigh', 'Omaha', 'Miami', 'Minneapolis', 
      'Tulsa', 'Cleveland', 'Wichita', 'New Orleans', 'Tampa', 'Honolulu', 'Anchorage'
    ],
    'Canada': [
      'Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton', 'Ottawa', 'Winnipeg',
      'Quebec City', 'Halifax', 'Saskatoon', 'Regina', 'Kelowna', 'St. Johns', 
      'Whitehorse', 'Yellowknife'
    ],
    'United Kingdom': [
      'London', 'Birmingham', 'Manchester', 'Glasgow', 'Liverpool', 'Leeds',
      'Edinburgh', 'Bristol', 'Cardiff', 'Belfast', 'Newcastle', 'Aberdeen', 
      'Southampton', 'Exeter', 'Inverness'
    ],
    'Germany': [
      'Berlin', 'Hamburg', 'Munich', 'Cologne', 'Frankfurt', 'Stuttgart', 'Düsseldorf',
      'Leipzig', 'Bremen', 'Dresden', 'Hanover', 'Nuremberg'
    ],
    'France': [
      'Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Strasbourg',
      'Montpellier', 'Bordeaux', 'Lille', 'Ajaccio', 'Bastia', 'Mulhouse'
    ],
    'Australia': [
      'Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast',
      'Canberra', 'Hobart', 'Cairns', 'Darwin'
    ],
    'Japan': [
      'Tokyo', 'Osaka', 'Nagoya', 'Sapporo', 'Fukuoka', 'Hiroshima', 'Sendai',
      'Okayama', 'Kumamoto', 'Kagoshima', 'Naha'
    ],
    'India': [
      'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune',
      'Ahmedabad', 'Jaipur', 'Lucknow', 'Nagpur', 'Kochi', 'Thiruvananthapuram', 
      'Calicut', 'Coimbatore', 'Guwahati', 'Amritsar', 'Varanasi', 'Goa'
    ],
    'China': [
      'Shanghai', 'Beijing', 'Chongqing', 'Tianjin', 'Guangzhou', 'Shenzhen',
      'Wuhan', 'Chengdu', 'Nanjing', 'Hangzhou', 'Xian', 'Qingdao', 'Kunming', 
      'Dalian', 'Zhengzhou', 'Changsha'
    ],
    'United Arab Emirates': [
      'Dubai', 'Abu Dhabi', 'Sharjah', 'Ras Al Khaimah'
    ],
    'Bangladesh': [
      'Dhaka', 'Chittagong', 'Sylhet'
    ],
    'Thailand': [
      'Bangkok', 'Chiang Mai', 'Phuket', 'Krabi', 'Koh Samui', 'Hat Yai', 'Udon Thani'
    ],
    'Malaysia': [
      'Kuala Lumpur', 'Penang', 'Johor Bahru', 'Kuching', 'Kota Kinabalu', 'Langkawi'
    ],
    'Singapore': [
      'Singapore'
    ],
    'Philippines': [
      'Manila', 'Cebu City', 'Davao', 'Iloilo City', 'Puerto Princesa', 'Kalibo', 
      'Caticlan', 'Clark'
    ],
    'Indonesia': [
      'Jakarta', 'Surabaya', 'Medan', 'Makassar', 'Denpasar', 'Yogyakarta', 'Manado'
    ],
    'Vietnam': [
      'Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Nha Trang', 'Hai Phong', 'Phu Quoc'
    ],
    'South Korea': [
      'Seoul', 'Busan', 'Daegu', 'Cheongju', 'Jeju'
    ],
    'Pakistan': [
      'Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta', 'Multan',
      'Faisalabad', 'Sialkot', 'Gwadar', 'Turbat', 'Dera Ghazi Khan'
    ],
    'Sri Lanka': [
      'Colombo', 'Hambantota', 'Jaffna'
    ],
    'Saudi Arabia': [
      'Riyadh', 'Jeddah', 'Dammam', 'Medina', 'Abha', 'Tabuk', 'Hail'
    ],
    'Qatar': [
      'Doha'
    ],
    'Kuwait': [
      'Kuwait City'
    ],
    'Bahrain': [
      'Manama'
    ],
    'Oman': [
      'Muscat', 'Salalah'
    ],
    'Jordan': [
      'Amman', 'Aqaba'
    ],
    'Lebanon': [
      'Beirut'
    ],
    'Israel': [
      'Tel Aviv', 'Jerusalem', 'Eilat', 'Haifa'
    ],
    'Turkey': [
      'Istanbul', 'Ankara', 'Antalya', 'Izmir', 'Adana', 'Trabzon', 'Gaziantep', 'Kayseri'
    ],
    'Iran': [
      'Tehran', 'Isfahan', 'Mashhad', 'Shiraz', 'Tabriz', 'Ahvaz', 'Kermanshah'
    ],
    'Iraq': [
      'Baghdad', 'Basra', 'Erbil', 'Najaf', 'Sulaymaniyah'
    ],
    'Egypt': [
      'Cairo', 'Alexandria', 'Hurghada', 'Sharm El Sheikh', 'Luxor', 'Aswan'
    ],
    'Azerbaijan': [
      'Baku', 'Ganja', 'Nakhchivan'
    ],
    'Uzbekistan': [
      'Tashkent', 'Samarkand', 'Bukhara', 'Urgench', 'Namangan', 'Fergana'
    ],
    'Kazakhstan': [
      'Almaty', 'Nur-Sultan', 'Shymkent', 'Aktobe', 'Atyrau', 'Oral', 'Karaganda'
    ],
    'Kyrgyzstan': [
      'Bishkek', 'Osh'
    ],
    'Tajikistan': [
      'Dushanbe', 'Khujand'
    ],
    'Turkmenistan': [
      'Ashgabat', 'Turkmenbashi'
    ],
    'Georgia': [
      'Tbilisi', 'Batumi', 'Kutaisi'
    ],
    'Armenia': [
      'Yerevan', 'Gyumri'
    ],
    'Afghanistan': [
      'Kabul', 'Herat', 'Kandahar', 'Mazar-i-Sharif'
    ]
};

export const getCitiesForCountry = (country: string): { value: string; label: string }[] => {
  const cities = CITIES_BY_COUNTRY[country] || [];
  return cities.map(city => ({ value: city, label: city }));
};

// Get top traveler-friendly cities for a country (max 5)
export const getTopCitiesForCountry = (country: string): { value: string; label: string }[] => {
  const cities = CITIES_BY_COUNTRY[country] || [];
  // Return first 5 cities as they are already ordered by popularity/importance
  return cities.map(city => ({ value: city, label: city }));
};

// Get all available countries
export const getAvailableCountries = (): { value: string; label: string }[] => {
  return COUNTRIES;
};
