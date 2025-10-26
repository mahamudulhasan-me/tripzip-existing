import React from 'react';
import { PLAN_STATUS } from '../../utils/constants';

interface PlanFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  sortOrder: 'asc' | 'desc';
  onSortOrderChange: (order: 'asc' | 'desc') => void;
}

const PlanFilters: React.FC<PlanFiltersProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortChange,
  sortOrder,
  onSortOrderChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search */}
      <div className="flex-1">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search plans..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-secondary-300 rounded-md leading-5 bg-white placeholder-secondary-500 focus:outline-none focus:placeholder-secondary-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      {/* Status Filter */}
      <div className="sm:w-48">
        <select
          value={statusFilter}
          onChange={e => onStatusFilterChange(e.target.value)}
          className="block w-full px-3 py-2 border border-secondary-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">All Status</option>
          <option value={PLAN_STATUS.DRAFT}>Draft</option>
          <option value={PLAN_STATUS.PROCESSING}>Processing</option>
          <option value={PLAN_STATUS.COMPLETED}>Completed</option>
          <option value={PLAN_STATUS.FAILED}>Failed</option>
        </select>
      </div>

      {/* Sort Options */}
      <div className="sm:w-48">
        <select
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
          className="block w-full px-3 py-2 border border-secondary-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="createdAt">Created Date</option>
          <option value="updatedAt">Updated Date</option>
          <option value="title">Title</option>
          <option value="status">Status</option>
          <option value="creditsUsed">Credits Used</option>
        </select>
      </div>

      {/* Sort Order */}
      <div className="sm:w-32">
        <button
          onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
          className="flex items-center justify-center w-full px-3 py-2 border border-secondary-300 rounded-md bg-white hover:bg-secondary-50 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
        >
          {sortOrder === 'asc' ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default PlanFilters;
