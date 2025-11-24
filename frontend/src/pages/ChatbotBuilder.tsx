import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { chatbotAPI } from '../services/api';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Save, Play } from 'lucide-react';

const initialNodes = [
  {
    id: '1',
    type: 'input',
    data: { label: 'Start' },
    position: { x: 250, y: 25 },
  },
];

const ChatbotBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'custom',
    settings: {
      model: 'gpt-4-turbo-preview',
      temperature: 0.7,
      maxTokens: 1000,
      systemPrompt: '',
      welcomeMessage: 'Hello! How can I help you today?',
    },
  });

  const { isLoading } = useQuery({
    queryKey: ['chatbot', id],
    queryFn: async () => {
      if (!id) return null;
      const response = await chatbotAPI.getOne(id);
      const chatbot = response.data.data.chatbot;
      setFormData({
        name: chatbot.name,
        description: chatbot.description || '',
        type: chatbot.type,
        settings: chatbot.settings || formData.settings,
      });
      return chatbot;
    },
    enabled: !!id,
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const data = {
        ...formData,
        flowConfig: { nodes, edges },
      };

      if (id) {
        return await chatbotAPI.update(id, data);
      } else {
        return await chatbotAPI.create(data);
      }
    },
    onSuccess: () => {
      navigate('/chatbots');
    },
  });

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleSave = () => {
    saveMutation.mutate();
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {id ? 'Edit Chatbot' : 'Create Chatbot'}
          </h1>
          <p className="text-gray-600">Build your custom AI chatbot</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary flex items-center">
            <Play className="w-4 h-4 mr-2" />
            Test
          </button>
          <button
            onClick={handleSave}
            disabled={saveMutation.isPending}
            className="btn btn-primary flex items-center"
          >
            <Save className="w-4 h-4 mr-2" />
            {saveMutation.isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Basic Info</h2>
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
                  Description
                </label>
                <textarea
                  className="input"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  className="input"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="custom">Custom</option>
                  <option value="customer_support">Customer Support</option>
                  <option value="lead_generation">Lead Generation</option>
                  <option value="faq">FAQ</option>
                  <option value="personal_assistant">Personal Assistant</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-4">AI Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Model
                </label>
                <select
                  className="input"
                  value={formData.settings.model}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      settings: { ...formData.settings, model: e.target.value },
                    })
                  }
                >
                  <option value="gpt-4-turbo-preview">GPT-4 Turbo</option>
                  <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Temperature: {formData.settings.temperature}
                </label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  className="w-full"
                  value={formData.settings.temperature}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      settings: { ...formData.settings, temperature: parseFloat(e.target.value) },
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  System Prompt
                </label>
                <textarea
                  className="input"
                  rows={4}
                  placeholder="You are a helpful assistant..."
                  value={formData.settings.systemPrompt}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      settings: { ...formData.settings, systemPrompt: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Welcome Message
                </label>
                <input
                  type="text"
                  className="input"
                  value={formData.settings.welcomeMessage}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      settings: { ...formData.settings, welcomeMessage: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Flow Builder */}
        <div className="lg:col-span-2">
          <div className="card h-[800px]">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Conversation Flow</h2>
            <div className="h-[calc(100%-3rem)] border border-gray-200 rounded-lg">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                fitView
              >
                <Controls />
                <MiniMap />
                <Background gap={12} size={1} />
              </ReactFlow>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotBuilder;
