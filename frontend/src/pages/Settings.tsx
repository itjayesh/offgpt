import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { Check } from 'lucide-react';

const Settings = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');

  const { data: usage } = useQuery({
    queryKey: ['usage'],
    queryFn: async () => {
      const response = await userAPI.getUsage();
      return response.data.data;
    },
  });

  const plans = [
    {
      name: 'Free',
      price: 0,
      features: ['1 chatbot', '50 messages/month', 'Basic templates'],
    },
    {
      name: 'Starter',
      price: 29,
      features: ['3 chatbots', '1,000 messages/month', 'API integrations', 'Email support'],
    },
    {
      name: 'Business',
      price: 99,
      features: [
        '10 chatbots',
        '10,000 messages/month',
        'Multi-channel deployment',
        'Analytics',
        'Priority support',
      ],
    },
    {
      name: 'Enterprise',
      price: 299,
      features: [
        'Unlimited chatbots',
        '100,000+ messages/month',
        'White-label',
        'Custom integrations',
        'Dedicated support',
      ],
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-64">
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-2 rounded-lg ${
                activeTab === 'profile'
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('billing')}
              className={`w-full text-left px-4 py-2 rounded-lg ${
                activeTab === 'billing'
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Billing & Plans
            </button>
            <button
              onClick={() => setActiveTab('api')}
              className={`w-full text-left px-4 py-2 rounded-lg ${
                activeTab === 'api'
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              API Keys
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="card max-w-2xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input type="text" className="input" defaultValue={user?.name} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input type="email" className="input" defaultValue={user?.email} />
                </div>
                <button className="btn btn-primary">Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div>
              <div className="card mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Current Plan</h2>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-medium text-gray-900 capitalize">
                      {user?.plan} Plan
                    </p>
                    <p className="text-sm text-gray-600">
                      {usage?.messagesUsed} / {usage?.messageQuota} messages used
                    </p>
                  </div>
                  <button className="btn btn-primary">Upgrade</button>
                </div>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-6">Available Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`card ${
                      user?.plan === plan.name.toLowerCase()
                        ? 'border-2 border-primary-600'
                        : ''
                    }`}
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      className={`w-full btn ${
                        user?.plan === plan.name.toLowerCase()
                          ? 'btn-secondary'
                          : 'btn-primary'
                      }`}
                      disabled={user?.plan === plan.name.toLowerCase()}
                    >
                      {user?.plan === plan.name.toLowerCase() ? 'Current Plan' : 'Select'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="card max-w-2xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6">API Keys</h2>
              <p className="text-gray-600 mb-6">
                Use these API keys to integrate OffGPT with your applications
              </p>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Production Key</span>
                    <button className="text-sm text-primary-600 hover:text-primary-700">
                      Copy
                    </button>
                  </div>
                  <code className="text-sm font-mono text-gray-900">
                    offgpt_prod_xxxxxxxxxxxxxxxxxxxxxxxx
                  </code>
                </div>
                <button className="btn btn-primary">Generate New Key</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
