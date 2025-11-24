import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { integrationAPI } from '../services/api';
import { Plus, Plug, Check, X } from 'lucide-react';

const Integrations = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    provider: '',
    credentials: { apiKey: '' },
  });

  const { data, refetch } = useQuery({
    queryKey: ['integrations'],
    queryFn: async () => {
      const response = await integrationAPI.getAll();
      return response.data.data.integrations;
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => integrationAPI.create(data),
    onSuccess: () => {
      refetch();
      setShowModal(false);
      setFormData({ name: '', provider: '', credentials: { apiKey: '' } });
    },
  });

  const testMutation = useMutation({
    mutationFn: (id: string) => integrationAPI.test(id),
  });

  const providers = [
    { value: 'zomato', label: 'Zomato', description: 'Restaurant and food delivery API' },
    { value: 'stripe', label: 'Stripe', description: 'Payment processing' },
    { value: 'hubspot', label: 'HubSpot', description: 'CRM and marketing automation' },
    { value: 'salesforce', label: 'Salesforce', description: 'Enterprise CRM' },
    { value: 'slack', label: 'Slack', description: 'Team communication' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Integrations</h1>
          <p className="text-gray-600">Connect external APIs and services</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn btn-primary flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Integration
        </button>
      </div>

      {data && data.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((integration: any) => (
            <div key={integration.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{integration.name}</h3>
                  <p className="text-sm text-gray-600 capitalize">{integration.provider}</p>
                </div>
                <div
                  className={`px-2 py-1 rounded text-xs ${
                    integration.isActive
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {integration.isActive ? 'Active' : 'Inactive'}
                </div>
              </div>

              <button
                onClick={() => testMutation.mutate(integration.id)}
                className="w-full btn btn-secondary"
              >
                Test Connection
              </button>

              {testMutation.data && testMutation.variables === integration.id && (
                <div
                  className={`mt-3 p-2 rounded text-sm ${
                    testMutation.data.data.data.testResult.success
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {testMutation.data.data.data.testResult.success ? (
                    <div className="flex items-center">
                      <Check className="w-4 h-4 mr-2" />
                      Connection successful
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <X className="w-4 h-4 mr-2" />
                      Connection failed
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <Plug className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No integrations yet</h3>
          <p className="text-gray-600 mb-6">Connect your first API to get started</p>
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary inline-flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Integration
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Add Integration</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Provider
                </label>
                <select
                  className="input"
                  value={formData.provider}
                  onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                >
                  <option value="">Select provider</option>
                  {providers.map((provider) => (
                    <option key={provider.value} value={provider.value}>
                      {provider.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Key
                </label>
                <input
                  type="password"
                  className="input"
                  value={formData.credentials.apiKey}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      credentials: { apiKey: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => createMutation.mutate(formData)}
                disabled={createMutation.isPending}
                className="flex-1 btn btn-primary"
              >
                {createMutation.isPending ? 'Adding...' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Integrations;
