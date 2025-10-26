import React from 'react';
import { DayData } from '../../types/itinerary';
import ActivityCard from './ActivityCard';
import AttractionCard from './AttractionCard';

interface ActivityListProps {
  day: DayData;
  planId: string;
  onActivitySelect?: (activityId: string) => void;
  onAttractionSelect?: (attractionId: string) => void;
}

// interface ActivityItemProps {
//   item: ActivityData | AttractionData;
//   type: 'activity' | 'attraction';
//   onSelect?: (id: string) => void;
// }

// const ActivityItem: React.FC<ActivityItemProps> = ({ item }) => {
//   const isSelected = item.selected;
//   const hasPhotos = item.pictures && item.pictures.length > 0;
//   const hasPrice = item.price && item.price > 0;

//   // const handleSelect = () => {
//   //   if (onSelect) {
//   //     onSelect(item.id);
//   //   }
//   // };

//   return (
//     <div
//       className={`border rounded-lg p-4 transition-all hover:shadow-md ${
//         isSelected 
//           ? 'border-primary-500 bg-primary-50 shadow-sm' 
//           : 'border-secondary-200 bg-white hover:border-secondary-300'
//       }`}
//     >
//       <div className="flex items-start space-x-4">
//         {/* Photo */}
//         {hasPhotos && (
//           <div className="flex-shrink-0">
//             <img
//               src={item.pictures[0]}
//               alt={item.name}
//               className="w-16 h-16 object-cover rounded-lg"
//               onError={(e) => {
//                 const target = e.target as HTMLImageElement;
//                 target.style.display = 'none';
//               }}
//             />
//           </div>
//         )}

//         {/* Content */}
//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between mb-2">
//             <div className="flex items-center space-x-2">
//               <h4 className="text-lg font-semibold text-secondary-900">
//                 {item.name}
//               </h4>
//               {item.rating && (
//                 <div className="flex items-center space-x-1">
//                   <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                   </svg>
//                   <span className="text-sm text-secondary-600">{item.rating}</span>
//                 </div>
//               )}
//             </div>

//             {/* {onSelect && (
//               <button
//                 onClick={handleSelect}
//                 className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
//                   isSelected
//                     ? 'bg-primary-600 text-white'
//                     : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
//                 }`}
//               >
//                 {isSelected ? 'Selected' : 'Select'}
//               </button>
//             )} */}
//           </div>

//           {/* Description */}
//           {(item.shortDescription || item.summary) && (
//             <p className="text-secondary-700 text-sm mb-3 line-clamp-2">
//               {item.shortDescription || item.summary}
//             </p>
//           )}

//           {/* Details */}
//           <div className="flex flex-wrap items-center gap-4 text-sm text-secondary-600">
//             {item.time && (
//               <div className="flex items-center space-x-1">
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                   />
//                 </svg>
//                 <span>{item.time}</span>
//               </div>
//             )}

//             {(item.minimumDuration || item.duration) && (
//               <div className="flex items-center space-x-1">
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                   />
//                 </svg>
//                 <span>
//                   {formatDurationString(item.minimumDuration || item.duration || '')}
//                 </span>
//               </div>
//             )}

//             {item.location && (
//               <div className="flex items-center space-x-1">
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
//                   />
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
//                   />
//                 </svg>
//                 <span className="truncate">{item.location}</span>
//               </div>
//             )}

//             {hasPrice && (
//               <div className="flex items-center space-x-1 font-medium text-primary-600">
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
//                   />
//                 </svg>
//                 <span>{formatCurrency(item.price!, item.currency || 'USD')}</span>
//               </div>
//             )}
//           </div>

//           {/* Booking Link */}
//           {item.bookingLink && (
//             <div className="mt-3">
//               <a
//                 href={item.bookingLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center space-x-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
//               >
//                 <span>Book Now</span>
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
//                   />
//                 </svg>
//               </a>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

const ActivityList: React.FC<ActivityListProps> = ({
  day,
  onActivitySelect,
  onAttractionSelect,
}) => {
  const hasActivities = day.activities && day.activities.length > 0;
  const hasAttractions = day.attractions && day.attractions.length > 0;

  if (!hasActivities && !hasAttractions) {
    return (
      <div className="bg-white border border-secondary-200 rounded-lg p-8 text-center">
        <div className="text-secondary-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-secondary-900 mb-2">No Activities Scheduled</h3>
        <p className="text-secondary-600">
          No activities or attractions are scheduled for this day.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Activities Section */}
      {hasActivities && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <svg className="w-5 h-5 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="text-xl font-semibold text-secondary-900">
              Activities ({day.activities.length})
            </h3>
          </div>
          <div className="space-y-4">
            {day.activities.map((activity, index) => (
              <ActivityCard
                key={activity.id || index}
                activity={activity}
                onSelect={onActivitySelect}
                showBookingLink={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Attractions Section */}
      {hasAttractions && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-secondary-900">
              Attractions ({day.attractions.length})
            </h3>
          </div>
          <div className="space-y-4">
            {day.attractions.map((attraction, index) => (
              // <ActivityItem
              //   key={attraction.id || index}
              //   item={attraction}
              //   type="attraction"
              //   onSelect={onAttractionSelect}
              // />
              <AttractionCard
                key={attraction.id || index}
                attraction={attraction}
                onSelect={onAttractionSelect}
                showBookingLink={true}
              ></AttractionCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityList;