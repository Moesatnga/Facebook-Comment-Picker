
import React from 'react';
import { PickerConfig } from '../types';

interface ConfigurationProps {
  config: PickerConfig;
  setConfig: React.Dispatch<React.SetStateAction<PickerConfig>>;
}

const Configuration: React.FC<ConfigurationProps> = ({ config, setConfig }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
        <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Draw Settings
      </h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Keyword Requirement</label>
          <input 
            type="text"
            placeholder="e.g. #Giveaway2024"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={config.mustContain}
            onChange={(e) => setConfig({ ...config, mustContain: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Winners</label>
            <input 
              type="number"
              min="1"
              max="10"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={config.winnerCount}
              onChange={(e) => setConfig({ ...config, winnerCount: parseInt(e.target.value) || 1 })}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Min Words</label>
            <input 
              type="number"
              min="0"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={config.minWords}
              onChange={(e) => setConfig({ ...config, minWords: parseInt(e.target.value) || 0 })}
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="flex items-center cursor-pointer group">
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={config.includeDuplicates}
                onChange={(e) => setConfig({ ...config, includeDuplicates: e.target.checked })}
              />
              <div className={`block w-10 h-6 rounded-full transition-colors ${config.includeDuplicates ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
              <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${config.includeDuplicates ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
            <span className="ml-3 text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Include duplicate users</span>
          </label>

          <label className="flex items-center cursor-pointer group">
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={config.useAiFiltering}
                onChange={(e) => setConfig({ ...config, useAiFiltering: e.target.checked })}
              />
              <div className={`block w-10 h-6 rounded-full transition-colors ${config.useAiFiltering ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
              <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${config.useAiFiltering ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
            <span className="ml-3 text-sm font-medium text-gray-700 group-hover:text-purple-600 transition-colors">Use AI Quality Filter ✨</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Configuration;
