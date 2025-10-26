export interface PlaceDetails {
  placeId: string;
  name: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
  countryCode?: string;
  types: string[];
}

export interface PlacePrediction {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText: string;
  types: string[];
}

class GooglePlacesService {
  private apiKey: string;
  private autocompleteService: google.maps.places.AutocompleteService | null = null;
  private placesService: google.maps.places.PlacesService | null = null;
  private geocoder: google.maps.Geocoder | null = null;
  private isLoaded = false;

  constructor() {
    this.apiKey = process.env.REACT_APP_GOOGLE_PLACES_API_KEY || '';
    this.initializeServices();
  }

  private async initializeServices(): Promise<void> {
    if (this.isLoaded) return;

    try {
      // Check if Google Maps is already loaded
      if (typeof google !== 'undefined' && google.maps) {
        this.setupServices();
        return;
      }

      // Load Google Maps API
      await this.loadGoogleMapsAPI();
      this.setupServices();
    } catch (error) {
      console.error('Failed to initialize Google Places API:', error);
      throw new Error('Google Places API initialization failed');
    }
  }

  private loadGoogleMapsAPI(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof google !== 'undefined' && google.maps) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${this.apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google Maps API'));
      
      document.head.appendChild(script);
    });
  }

  private setupServices(): void {
    if (typeof google === 'undefined' || !google.maps) {
      throw new Error('Google Maps API not available');
    }

    this.autocompleteService = new google.maps.places.AutocompleteService();
    this.geocoder = new google.maps.Geocoder();
    
    // Create a dummy div for PlacesService (required by Google Maps API)
    const dummyDiv = document.createElement('div');
    const map = new google.maps.Map(dummyDiv);
    this.placesService = new google.maps.places.PlacesService(map);
    
    this.isLoaded = true;
  }

  async searchCities(input: string): Promise<PlacePrediction[]> {
    if (!input.trim()) return [];

    await this.initializeServices();

    return new Promise((resolve, reject) => {
      if (!this.autocompleteService) {
        reject(new Error('Autocomplete service not available'));
        return;
      }

      const request: google.maps.places.AutocompletionRequest = {
        input: input.trim(),
        types: ['(cities)'], // Only cities
        // No componentRestrictions for global search
      };

      this.autocompleteService.getPlacePredictions(request, (predictions, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
          const results: PlacePrediction[] = predictions.map(prediction => ({
            placeId: prediction.place_id,
            description: prediction.description,
            mainText: prediction.structured_formatting.main_text,
            secondaryText: prediction.structured_formatting.secondary_text || '',
            types: prediction.types || [],
          }));
          resolve(results);
        } else if (status === google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
          resolve([]);
        } else {
          console.error('Places API error:', status);
          reject(new Error(`Places API error: ${status}`));
        }
      });
    });
  }

  async getPlaceDetails(placeId: string): Promise<PlaceDetails> {
    await this.initializeServices();

    return new Promise((resolve, reject) => {
      if (!this.placesService) {
        reject(new Error('Places service not available'));
        return;
      }

      const request: google.maps.places.PlaceDetailsRequest = {
        placeId,
        fields: [
          'place_id',
          'name',
          'geometry.location'
        ],
      };

      this.placesService.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place) {
          const location = place.geometry?.location;
          if (!location) {
            reject(new Error('No location data available'));
            return;
          }

          // Extract city and country from address components
          let city = '';
          let country = '';
          let countryCode = '';

          if (place.address_components) {
            for (const component of place.address_components) {
              const types = component.types;
              
              if (types.includes('locality') || types.includes('administrative_area_level_1')) {
                city = component.long_name;
              }
              
              if (types.includes('country')) {
                country = component.long_name;
                countryCode = component.short_name;
              }
            }
          }

          const placeDetails: PlaceDetails = {
            placeId: place.place_id!,
            name: place.name!,
            formattedAddress: place.formatted_address!,
            latitude: location.lat(),
            longitude: location.lng(),
            city: city || place.name!,
            country,
            countryCode,
            types: place.types || [],
          };

          resolve(placeDetails);
        } else {
          console.error('Place details API error:', status);
          reject(new Error(`Place details API error: ${status}`));
        }
      });
    });
  }

  async geocodeAddress(address: string): Promise<PlaceDetails | null> {
    await this.initializeServices();

    return new Promise((resolve, reject) => {
      if (!this.geocoder) {
        reject(new Error('Geocoder service not available'));
        return;
      }

      this.geocoder.geocode({ address }, (results, status) => {
        if (status === google.maps.GeocoderStatus.OK && results && results[0]) {
          const result = results[0];
          const location = result.geometry.location;

          // Extract city and country from address components
          let city = '';
          let country = '';
          let countryCode = '';

          for (const component of result.address_components) {
            const types = component.types;
            
            if (types.includes('locality') || types.includes('administrative_area_level_1')) {
              city = component.long_name;
            }
            
            if (types.includes('country')) {
              country = component.long_name;
              countryCode = component.short_name;
            }
          }

          const placeDetails: PlaceDetails = {
            placeId: result.place_id,
            name: city || result.formatted_address,
            formattedAddress: result.formatted_address,
            latitude: location.lat(),
            longitude: location.lng(),
            city,
            country,
            countryCode,
            types: result.types,
          };

          resolve(placeDetails);
        } else if (status === google.maps.GeocoderStatus.ZERO_RESULTS) {
          resolve(null);
        } else {
          console.error('Geocoder API error:', status);
          reject(new Error(`Geocoder API error: ${status}`));
        }
      });
    });
  }
}

export const googlePlacesService = new GooglePlacesService();
