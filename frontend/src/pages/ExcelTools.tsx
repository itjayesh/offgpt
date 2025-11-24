import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { excelAPI } from '../services/api';
import { FileSpreadsheet, Wand2, CheckCircle2, Trash2, Code } from 'lucide-react';

const ExcelTools = () => {
  const [activeTab, setActiveTab] = useState('formula');
  const [formulaDesc, setFormulaDesc] = useState('');
  const [generatedFormula, setGeneratedFormula] = useState('');

  const formulaMutation = useMutation({
    mutationFn: (description: string) => excelAPI.generateFormula(description),
    onSuccess: (response) => {
      setGeneratedFormula(response.data.data.formula);
    },
  });

  const tabs = [
    { id: 'formula', name: 'Formula Generator', icon: Wand2 },
    { id: 'validate', name: 'Data Validator', icon: CheckCircle2 },
    { id: 'clean', name: 'Data Cleaner', icon: Trash2 },
    { id: 'vba', name: 'VBA Generator', icon: Code },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Excel AI Tools</h1>
        <p className="text-gray-600">AI-powered tools for Excel automation</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-3 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Formula Generator */}
      {activeTab === 'formula' && (
        <div className="card max-w-3xl">
          <div className="flex items-center mb-6">
            <FileSpreadsheet className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-bold text-gray-900">Formula Generator</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe what you want the formula to do
              </label>
              <textarea
                className="input"
                rows={4}
                placeholder="Example: Calculate the sum of values in column A if the corresponding value in column B is greater than 100"
                value={formulaDesc}
                onChange={(e) => setFormulaDesc(e.target.value)}
              />
            </div>

            <button
              onClick={() => formulaMutation.mutate(formulaDesc)}
              disabled={formulaMutation.isPending || !formulaDesc}
              className="btn btn-primary"
            >
              {formulaMutation.isPending ? 'Generating...' : 'Generate Formula'}
            </button>

            {generatedFormula && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-900">Generated Formula</h3>
                  <button
                    onClick={() => navigator.clipboard.writeText(generatedFormula)}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Copy
                  </button>
                </div>
                <code className="block bg-white p-3 rounded border border-gray-200 text-sm font-mono">
                  {generatedFormula}
                </code>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Data Validator */}
      {activeTab === 'validate' && (
        <div className="card max-w-3xl">
          <div className="flex items-center mb-6">
            <CheckCircle2 className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-bold text-gray-900">Data Validator</h2>
          </div>
          <p className="text-gray-600">
            Upload your data and define validation rules to automatically check for errors,
            anomalies, and compliance issues.
          </p>
          <div className="mt-6 text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
            <FileSpreadsheet className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-600">Upload Excel file or paste data</p>
            <button className="btn btn-primary mt-4">Choose File</button>
          </div>
        </div>
      )}

      {/* Data Cleaner */}
      {activeTab === 'clean' && (
        <div className="card max-w-3xl">
          <div className="flex items-center mb-6">
            <Trash2 className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-bold text-gray-900">Data Cleaner</h2>
          </div>
          <p className="text-gray-600">
            Automatically remove duplicates, fix formatting issues, and standardize your data.
          </p>
          <div className="mt-6 space-y-4">
            <div>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Remove duplicate rows
              </label>
            </div>
            <div>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Standardize date formats
              </label>
            </div>
            <div>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Trim whitespace
              </label>
            </div>
            <div>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Fix capitalization
              </label>
            </div>
          </div>
        </div>
      )}

      {/* VBA Generator */}
      {activeTab === 'vba' && (
        <div className="card max-w-3xl">
          <div className="flex items-center mb-6">
            <Code className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-bold text-gray-900">VBA Generator</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe the VBA macro you need
              </label>
              <textarea
                className="input"
                rows={4}
                placeholder="Example: Create a macro that automatically formats selected cells with alternating row colors"
              />
            </div>
            <button className="btn btn-primary">Generate VBA Code</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExcelTools;
