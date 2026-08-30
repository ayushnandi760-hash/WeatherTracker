import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Bell, Loader2, AlertCircle } from 'lucide-react';
import api from '../services/api';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form state
  const [city, setCity] = useState('');
  const [parameter, setParameter] = useState('TEMPERATURE');
  const [operator, setOperator] = useState('GREATER_THAN');
  const [thresholdValue, setThresholdValue] = useState('');
  const [active, setActive] = useState(true);
  
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await api.get('/alerts');
      setAlerts(response.data);
    } catch (err) {
      setError('Failed to load alerts');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setCity('');
    setParameter('TEMPERATURE');
    setOperator('GREATER_THAN');
    setThresholdValue('');
    setActive(true);
    setEditingId(null);
    setShowModal(false);
  };

  const handleEdit = (alert) => {
    setCity(alert.city);
    setParameter(alert.parameter);
    setOperator(alert.operator);
    setThresholdValue(alert.thresholdValue.toString());
    setActive(alert.active);
    setEditingId(alert.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this alert?')) {
      try {
        await api.delete(`/alerts/${id}`);
        setAlerts(alerts.filter(a => a.id !== id));
      } catch (err) {
        setError('Failed to delete alert');
      }
    }
  };

  const handleToggleActive = async (alert) => {
    try {
      const updatedAlert = { ...alert, active: !alert.active };
      const res = await api.put(`/alerts/${alert.id}`, updatedAlert);
      setAlerts(alerts.map(a => a.id === alert.id ? res.data : a));
    } catch (err) {
      setError('Failed to update alert status');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    
    const payload = {
      city,
      parameter,
      operator,
      thresholdValue: parseFloat(thresholdValue),
      active
    };

    try {
      if (editingId) {
        const res = await api.put(`/alerts/${editingId}`, payload);
        setAlerts(alerts.map(a => a.id === editingId ? res.data : a));
      } else {
        const res = await api.post('/alerts', payload);
        setAlerts([...alerts, res.data]);
      }
      resetForm();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save alert');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-[50vh]"><Loader2 className="w-8 h-8 animate-spin text-sky-500" /></div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">
            <Bell className="w-8 h-8 text-sky-400" />
            Weather Alerts
          </h1>
          <p className="text-slate-400 mt-1">Manage your custom weather notifications</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowModal(true); }}
          className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-sky-500/20"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">New Alert</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-8 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      {alerts.length === 0 ? (
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-12 text-center">
          <Bell className="w-16 h-16 mx-auto mb-4 text-slate-600" />
          <h3 className="text-xl font-medium text-white mb-2">No alerts yet</h3>
          <p className="text-slate-400 mb-6">Create your first alert to get notified about weather changes.</p>
          <button
            onClick={() => { resetForm(); setShowModal(true); }}
            className="text-sky-400 font-medium hover:underline flex items-center justify-center gap-1 mx-auto"
          >
            <Plus className="w-4 h-4" /> Create Alert
          </button>
        </div>
      ) : (
        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/50 border-b border-slate-700">
                  <th className="p-4 text-slate-400 font-medium">City</th>
                  <th className="p-4 text-slate-400 font-medium">Condition</th>
                  <th className="p-4 text-slate-400 font-medium">Threshold</th>
                  <th className="p-4 text-slate-400 font-medium">Status</th>
                  <th className="p-4 text-slate-400 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((alert) => (
                  <tr key={alert.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                    <td className="p-4 font-medium text-white">{alert.city}</td>
                    <td className="p-4 text-slate-300">
                      {alert.parameter} {alert.operator.replace('_', ' ')}
                    </td>
                    <td className="p-4 text-sky-400 font-semibold">{alert.thresholdValue}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleActive(alert)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${alert.active ? 'bg-sky-500' : 'bg-slate-600'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${alert.active ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(alert)}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(alert.id)}
                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editingId ? 'Edit Alert' : 'Create Alert'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">City Name</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="e.g. London"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Parameter</label>
                <select
                  value={parameter}
                  onChange={(e) => setParameter(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 appearance-none"
                >
                  <option value="TEMPERATURE">Temperature (°C)</option>
                  <option value="HUMIDITY">Humidity (%)</option>
                  <option value="WIND_SPEED">Wind Speed (m/s)</option>
                  <option value="PRESSURE">Pressure (hPa)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Condition</label>
                <select
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 appearance-none"
                >
                  <option value="GREATER_THAN">Greater Than</option>
                  <option value="LESS_THAN">Less Than</option>
                  <option value="EQUAL_TO">Equal To</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Threshold Value</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={thresholdValue}
                  onChange={(e) => setThresholdValue(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="e.g. 30"
                />
              </div>

              <div className="flex items-center gap-3 py-2">
                <input
                  type="checkbox"
                  id="activeCheck"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-700 text-sky-500 focus:ring-sky-500 bg-slate-900"
                />
                <label htmlFor="activeCheck" className="text-slate-300 select-none">
                  Alert is active
                </label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-700 mt-6">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-medium py-2.5 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-medium py-2.5 rounded-lg transition-colors disabled:opacity-70 flex items-center justify-center shadow-lg shadow-sky-500/20"
                >
                  {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Alert'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Alerts;
