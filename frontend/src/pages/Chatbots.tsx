import { useQuery } from '@tanstack/react-query';
import { chatbotAPI } from '../services/api';
import { Link } from 'react-router-dom';
import { Plus, MessageSquare, Edit, Trash2 } from 'lucide-react';

const Chatbots = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['chatbots'],
    queryFn: async () => {
      const response = await chatbotAPI.getAll();
      return response.data.data.chatbots;
    },
  });

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this chatbot?')) {
      await chatbotAPI.delete(id);
      window.location.reload();
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Chatbots</h1>
          <p className="text-gray-600">Manage your AI chatbots</p>
        </div>
        <Link to="/chatbots/new" className="btn btn-primary flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Create Chatbot
        </Link>
      </div>

      {data && data.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((chatbot: any) => (
            <div key={chatbot.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{chatbot.name}</h3>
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

              {chatbot.description && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{chatbot.description}</p>
              )}

              <div className="flex items-center gap-2">
                <Link
                  to={`/chatbots/${chatbot.id}`}
                  className="flex-1 btn btn-primary flex items-center justify-center"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(chatbot.id)}
                  className="btn btn-danger"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No chatbots yet</h3>
          <p className="text-gray-600 mb-6">Create your first chatbot to get started</p>
          <Link to="/chatbots/new" className="btn btn-primary inline-flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Create Chatbot
          </Link>
        </div>
      )}
    </div>
  );
};

export default Chatbots;
