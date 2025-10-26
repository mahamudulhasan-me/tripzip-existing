import React, { useState } from 'react';
import { PhotoGalleryProps, PhotoModalProps } from '../../types/itinerary';

// Photo modal component for full-screen viewing
const PhotoModal: React.FC<PhotoModalProps> = ({
  photos,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  if (!isOpen) return null;

  const handlePrevious = () => {
    onNavigate(currentIndex > 0 ? currentIndex - 1 : photos.length - 1);
  };

  const handleNext = () => {
    onNavigate(currentIndex < photos.length - 1 ? currentIndex + 1 : 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') handlePrevious();
    if (e.key === 'ArrowRight') handleNext();
  };

  // Touch/swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && photos.length > 1) {
      handleNext();
    }
    if (isRightSwipe && photos.length > 1) {
      handlePrevious();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="dialog"
      aria-label="Photo gallery modal"
    >
      <div
        className="relative max-w-4xl max-h-full p-2 sm:p-4 swipeable"
        onClick={e => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 text-white hover:text-gray-300 transition-colors touch-button bg-black bg-opacity-50 rounded-full p-2"
          aria-label="Close photo gallery"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Navigation buttons - Hidden on mobile, shown on desktop */}
        {photos.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="hidden sm:block absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black bg-opacity-50 rounded-full p-2 touch-button"
              aria-label="Previous photo"
            >
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="hidden sm:block absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black bg-opacity-50 rounded-full p-2 touch-button"
              aria-label="Next photo"
            >
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* Main image */}
        <img
          src={photos[currentIndex]}
          alt={`Photo ${currentIndex + 1} of ${photos.length}`}
          className="max-w-full max-h-full object-contain"
          onError={e => {
            const target = e.target as HTMLImageElement;
            target.src = '/api/placeholder/800/600';
          }}
        />

        {/* Photo counter */}
        {photos.length > 1 && (
          <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 text-white text-xs sm:text-sm bg-black bg-opacity-50 px-2 sm:px-3 py-1 rounded-full">
            {currentIndex + 1} / {photos.length}
          </div>
        )}

        {/* Mobile swipe instruction */}
        {photos.length > 1 && (
          <div className="sm:hidden absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white text-xs bg-black bg-opacity-50 px-3 py-1 rounded-full">
            Swipe to navigate
          </div>
        )}
      </div>
    </div>
  );
};

// Main PhotoGallery component
const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, title, className = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!photos || photos.length === 0) {
    return (
      <div className={`bg-gray-100 rounded-lg flex items-center justify-center ${className}`}>
        <div className="text-center p-8">
          <svg
            className="w-12 h-12 text-gray-400 mx-auto mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-gray-500 text-sm">No photos available</p>
        </div>
      </div>
    );
  }

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const navigateModal = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <div className={`relative ${className}`}>
        {title && <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>}

        {photos.length === 1 ? (
          // Single photo display
          <div className="relative group cursor-pointer" onClick={() => openModal(0)}>
            <img
              src={photos[0]}
              alt={title || 'Trip photo'}
              className="w-full h-64 object-cover rounded-lg"
              onError={e => {
                const target = e.target as HTMLImageElement;
                target.src = '/api/placeholder/800/600';
              }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
              <svg
                className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                />
              </svg>
            </div>
          </div>
        ) : (
          // Multiple photos carousel - responsive layout
          <>
            {/* Mobile Layout - Single photo with dots */}
            <div className="block sm:hidden">
              <div
                className="relative group cursor-pointer"
                onClick={() => openModal(currentIndex)}
              >
                <img
                  src={photos[currentIndex]}
                  alt={`${title || 'Trip'} - Photo ${currentIndex + 1}`}
                  className="w-full h-48 object-cover rounded-lg"
                  onError={e => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/api/placeholder/800/600';
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-active:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white opacity-0 group-active:opacity-100 transition-opacity duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>

                {/* Navigation arrows for mobile */}
                {photos.length > 1 && (
                  <>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        setCurrentIndex(currentIndex > 0 ? currentIndex - 1 : photos.length - 1);
                      }}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full touch-button"
                      aria-label="Previous photo"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        setCurrentIndex(currentIndex < photos.length - 1 ? currentIndex + 1 : 0);
                      }}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full touch-button"
                      aria-label="Next photo"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Photo dots indicator */}
              {photos.length > 1 && (
                <div className="relative mt-3 max-w-full">
                  {photos.length <= 10 ? (
                    // Show all dots when 10 or fewer photos
                    <div className="flex justify-center space-x-2 px-2">
                      {photos.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentIndex(index)}
                          className={`flex-shrink-0 w-2 h-2 rounded-full transition-colors touch-button ${
                            index === currentIndex ? 'bg-primary-600' : 'bg-gray-300'
                          }`}
                          aria-label={`View photo ${index + 1}`}
                        />
                      ))}
                    </div>
                  ) : (
                    // Scrollable dots for more than 10 photos
                    <div className="relative overflow-hidden">
                      <div className="flex justify-start space-x-2 overflow-x-auto scrollbar-hide px-4 py-1 smooth-scroll">
                        {photos.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`flex-shrink-0 w-2 h-2 rounded-full transition-colors touch-button ${
                              index === currentIndex ? 'bg-primary-600' : 'bg-gray-300'
                            }`}
                            aria-label={`View photo ${index + 1}`}
                          />
                        ))}
                      </div>
                      {/* Fade indicators for scrollable content */}
                      <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-white to-transparent pointer-events-none" />
                      <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-white to-transparent pointer-events-none" />
                      {/* Photo counter for many photos */}
                      <div className="text-center mt-1">
                        <span className="text-xs text-gray-500">
                          {currentIndex + 1} of {photos.length}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Desktop Layout - Grid */}
            <div className="hidden sm:grid grid-cols-4 gap-2">
              {/* Main photo */}
              <div
                className="col-span-3 relative group cursor-pointer"
                onClick={() => openModal(0)}
              >
                <img
                  src={photos[0]}
                  alt={`${title || 'Trip'} - Main photo`}
                  className="w-full h-48 sm:h-64 object-cover rounded-lg"
                  onError={e => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/api/placeholder/800/600';
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 sm:w-8 sm:h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
              </div>

              {/* Thumbnail grid */}
              <div className="grid grid-rows-2 gap-2">
                {photos.slice(1, 3).map((photo, index) => (
                  <div
                    key={index + 1}
                    className="relative group cursor-pointer"
                    onClick={() => openModal(index + 1)}
                  >
                    <img
                      src={photo}
                      alt={`${title || 'Trip'} - Photo ${index + 2}`}
                      className="w-full h-[calc(6rem-0.25rem)] sm:h-[calc(8rem-0.25rem)] object-cover rounded-lg"
                      onError={e => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/api/placeholder/400/300';
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg" />
                  </div>
                ))}

                {/* Show more photos indicator */}
                {photos.length > 3 && (
                  <div
                    className="relative group cursor-pointer bg-gray-100 rounded-lg flex items-center justify-center"
                    onClick={() => openModal(3)}
                  >
                    <div className="text-center">
                      <span className="text-lg sm:text-2xl font-semibold text-gray-600">
                        +{photos.length - 3}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">more</p>
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200 rounded-lg" />
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Photo modal */}
      <PhotoModal
        photos={photos}
        currentIndex={currentIndex}
        isOpen={isModalOpen}
        onClose={closeModal}
        onNavigate={navigateModal}
      />
    </>
  );
};

export default PhotoGallery;
