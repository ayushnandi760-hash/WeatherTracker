import React, { useState } from 'react';
import { Search, Thermometer, Droplets, Wind, Gauge, Loader2, Calendar, CloudRain } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    
    setLoading(true);
    setError('');
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        api.get(`/weather/current/${city}`),
        api.get(`/weather/forecast/${city}`)
      ]);
      setWeather(weatherRes.data);
      
      // Group forecast by day
      const dailyData = [];
      const list = forecastRes.data.list;
      let currentDay = '';
      
      list.forEach(item => {
        const date = new Date(item.dateTime).toLocaleDateString();
        if (date !== currentDay && dailyData.length < 5) {
          dailyData.push(item);
          currentDay = date;
        }
      });
      
      setForecast({ ...forecastRes.data, list: dailyData });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Weather Dashboard</h1>
          <p className="text-slate-400 mt-1">Search for current weather and 5-day forecast</p>
        </div>
        
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className="bg-slate-800 border border-slate-700 rounded-lg py-2 pl-10 pr-4 w-full md:w-64 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-70 flex items-center justify-center min-w-[100px]"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Search'}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-8">
          {error}
        </div>
      )}

      {weather && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Current Weather Card */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 lg:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row justify-between md:items-end mb-8 gap-4">
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2">{weather.city}</h2>
                  <p className="text-xl text-sky-400 capitalize">{weather.condition}</p>
                </div>
                <div className="text-5xl md:text-6xl font-bold text-white">
                  {Math.round(weather.temperature)}°C
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 flex items-center gap-4">
                  <div className="p-3 bg-blue-500/20 text-blue-400 rounded-lg">
                    <Thermometer className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Temp</p>
                    <p className="font-semibold text-white">{weather.temperature}°C</p>
                  </div>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 flex items-center gap-4">
                  <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-lg">
                    <Droplets className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Humidity</p>
                    <p className="font-semibold text-white">{weather.humidity}%</p>
                  </div>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 flex items-center gap-4">
                  <div className="p-3 bg-teal-500/20 text-teal-400 rounded-lg">
                    <Wind className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Wind</p>
                    <p className="font-semibold text-white">{weather.windSpeed} m/s</p>
                  </div>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 flex items-center gap-4">
                  <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-lg">
                    <Gauge className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Pressure</p>
                    <p className="font-semibold text-white">{weather.pressure} hPa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Day Forecast */}
          {forecast && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-sky-400" />
                5-Day Forecast
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {forecast.list.map((item, index) => (
                  <div key={index} className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-center hover:bg-slate-750 transition-colors">
                    <p className="text-slate-400 text-sm mb-2">
                      {new Date(item.dateTime).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                    <p className="text-2xl font-bold text-white mb-1">{Math.round(item.temperature)}°</p>
                    <p className="text-sky-400 text-sm capitalize">{item.condition}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!weather && !loading && !error && (
        <div className="text-center py-20 text-slate-500">
          <CloudRain className="w-20 h-20 mx-auto mb-4 opacity-20" />
          <p className="text-xl">Search for a city to see the weather</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
