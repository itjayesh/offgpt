import { useQuery } from '@tanstack/react-query';
import { chatbotAPI, userAPI } from '../services/api';
import { MessageSquare, Zap, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { data: chatbots } = useQuery({
    queryKey: ['chatbots'],
    queryFn: async () => {
      const response = await chatbotAPI.getAll();
      return response.data.data.chatbots;
    },
  });

  const { data: usage } = useQuery({
    queryKey: ['usage'],
    queryFn: async () => {
      const response = await userAPI.getUsage();
      return response.data.data;
    },
  });

  const stats = [
    {
      name: 'Total Chatbots',
      value: chatbots?.length || 0,
      icon: MessageSquare,
      color: 'bg-blue-500',
    },
    {
      name: 'Messages Used',
      value: usage?.messagesUsed || 0,
      icon: Zap,
      color: 'bg-green-500',
    },
    {
      name: 'Active Conversations',
      value: 0,
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      name: 'Avg Response Time',
      value: '1.2s',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/chatbots/new"
              className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
            >
              <h3 className="font-medium text-gray-900 mb-1">Create New Chatbot</h3>
              <p className="text-sm text-gray-600">Build a custom AI chatbot from scratch</p>
            </Link>
            <Link
              to="/integrations"
              className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
            >
              <h3 className="font-medium text-gray-900 mb-1">Add Integration</h3>
              <p className="text-sm text-gray-600">Connect external APIs and services</p>
            </Link>
            <Link
              to="/excel"
              className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
            >
              <h3 className="font-medium text-gray-900 mb-1">Excel AI Tools</h3>
              <p className="text-sm text-gray-600">Generate formulas and automate tasks</p>
            </Link>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Chatbots</h2>
          {chatbots && chatbots.length > 0 ? (
            <div className="space-y-3">
              {chatbots.slice(0, 5).map((chatbot: any) => (
                <Link
                  key={chatbot.id}
                  to={`/chatbots/${chatbot.id}`}
                  className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900">{chatbot.name}</h3>
                      <p className="text-sm text-gray-600 capitalize">{chatbot.type}</p>
                    </div>
                    <div
                      className={`px-2 py-1 rounded text-xs ${
                        chatbot.isActive
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {chatbot.isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No chatbots yet</p>
              <Link to="/chatbots/new" className="text-primary-600 hover:text-primary-700 text-sm">
                Create your first chatbot
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
