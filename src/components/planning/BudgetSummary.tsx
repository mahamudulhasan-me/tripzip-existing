import React from 'react';
import { BudgetSummary as BudgetSummaryType } from '../../types/itinerary';

interface BudgetSummaryProps {
  budgetSummary: BudgetSummaryType;
}

// Utility function to round fractional amounts to next whole number
const formatCeiledAmount = (value: number | string): string => {
  const numericValue = typeof value === 'string' 
    ? parseFloat(value.replace(/[^0-9.]/g, '')) 
    : value;
  
  if (isNaN(numericValue)) {
    return typeof value === 'string' ? value : '$0';
  }
  
  return `$${Math.ceil(numericValue).toLocaleString()}`;
};

const BudgetSummary: React.FC<BudgetSummaryProps> = ({ budgetSummary }) => {
  return (
    <div className="mobile-card">
      <div className="flex items-center mb-4">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="responsive-subheading text-gray-900">Budget Summary</h3>
      </div>
      
      {/* Total Cost */}
      <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
        <div className="text-center">
          <div className="text-sm sm:text-base text-gray-600 mb-1">Estimated Total Cost</div>
          <div className="text-2xl sm:text-3xl font-bold text-green-600">
            {formatCeiledAmount(budgetSummary.totalBudgetRange.estimated)}
          </div>
          {budgetSummary.totalBudgetRange && (
            <div className="mt-2 text-sm text-gray-600">
              Range: {formatCeiledAmount(budgetSummary.totalBudgetRange.min)} - {formatCeiledAmount(budgetSummary.totalBudgetRange.max)}
            </div>
          )}
        </div>
      </div>
      
      {/* Cost Breakdown */}
      <div className="mb-6">
        <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Cost Breakdown</h4>
        <div className="space-y-2">
          {Object.entries(budgetSummary.costBreakdown)
            .filter(([, budget]) => budget && budget.estimated > 0)
            .map(([category, budget]) => {
              const range = budgetSummary.costBreakdown?.[category];
              return (
                <div key={category} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm sm:text-base text-gray-700 font-medium capitalize">
                      {category.replace('_', ' ')}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-gray-900">
                      {formatCeiledAmount(budget.estimated)}
                    </span>
                  </div>
                  {range && (
                    <div className="mt-1 text-xs text-gray-500">
                      Range: {formatCeiledAmount(range.min)} - {formatCeiledAmount(range.max)}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
      
      {/* Budget Saving Tips */}
      {budgetSummary.budgetSavingTips.length > 0 && (
        <div className="mb-6">
          <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Budget Saving Tips
          </h4>
          <div className="space-y-2">
            {budgetSummary.budgetSavingTips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-2 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm sm:text-base text-gray-700">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Spending Tips */}
      {budgetSummary.spendingTips.length > 0 && (
        <div>
          <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Spending Tips
          </h4>
          <div className="space-y-2">
            {budgetSummary.spendingTips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm sm:text-base text-gray-700">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetSummary;
