import React, { useState } from 'react';
import { Bot, Send, Sparkles, Brain, TrendingUp, FileText, Award, AlertCircle, Lightbulb, MessageSquare, Zap } from 'lucide-react';
import type { AIQuery, AIInsight, Document, Scheme } from '../types';

interface GenAIProps {
  documents: Document[];
  schemes: Scheme[];
}

export default function GenAI({ documents, schemes }: GenAIProps) {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'insights' | 'recommendations'>('chat');
  
  const [queries, setQueries] = useState<AIQuery[]>([
    {
      id: 'q1',
      query: 'What government schemes am I eligible for based on my documents?',
      response: 'Based on your verified Community Forest Right Certificate and pending Individual Land Title, you are eligible for:\n\n1. **PM-KISAN Scheme** - ₹6,000 annual support for small farmers\n2. **Forest Rights Act Implementation** - Legal recognition of forest rights\n3. **MGNREGA** - 100 days guaranteed employment\n\nI recommend applying for PM-KISAN first as the deadline is March 31, 2024.',
      timestamp: '2024-01-20 10:30 AM',
      type: 'scheme_recommendation'
    },
    {
      id: 'q2',
      query: 'How can I improve my document verification success rate?',
      response: 'To improve your document verification:\n\n1. **Ensure clear scans** - Use high resolution (300 DPI minimum)\n2. **Complete information** - Fill all required fields\n3. **Proper format** - Submit in PDF format when possible\n4. **Supporting documents** - Include witness statements for community rights\n5. **Official stamps** - Ensure all documents have proper government seals\n\nYour current success rate is 67% (2/3 documents verified).',
      timestamp: '2024-01-19 02:15 PM',
      type: 'document_analysis'
    }
  ]);

  const [insights] = useState<AIInsight[]>([
    {
      id: 'insight1',
      title: 'High Priority: PM-KISAN Application Deadline Approaching',
      description: 'You have 40 days left to apply for PM-KISAN scheme. Based on your land holdings, you could receive ₹6,000 annually.',
      category: 'opportunity',
      priority: 'high',
      actionable: true
    },
    {
      id: 'insight2',
      title: 'Document Optimization Needed',
      description: 'Your Individual Land Title is pending verification. Consider resubmitting with clearer boundary markings.',
      category: 'compliance',
      priority: 'medium',
      actionable: true
    },
    {
      id: 'insight3',
      title: 'Asset Mapping Incomplete',
      description: 'You have mapped 4 assets but 2 are still pending verification. Complete verification to unlock more schemes.',
      category: 'optimization',
      priority: 'medium',
      actionable: true
    },
    {
      id: 'insight4',
      title: 'Eligibility Score: 85%',
      description: 'Your profile shows high eligibility for forest-related schemes. Consider exploring habitat rights documentation.',
      category: 'eligibility',
      priority: 'low',
      actionable: false
    }
  ]);

  const handleSendQuery = async () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const newQuery: AIQuery = {
        id: `q${Date.now()}`,
        query: query,
        response: generateAIResponse(query),
        timestamp: new Date().toLocaleString(),
        type: 'general_query'
      };
      
      setQueries([newQuery, ...queries]);
      setQuery('');
      setIsLoading(false);
    }, 2000);
  };

  const generateAIResponse = (userQuery: string): string => {
    const lowerQuery = userQuery.toLowerCase();
    
    if (lowerQuery.includes('scheme') || lowerQuery.includes('eligible')) {
      return `Based on your profile analysis, I've identified several schemes you may be eligible for:\n\n**Immediate Opportunities:**\n• PM-KISAN: ₹6,000/year for small farmers\n• Jal Jeevan Mission: Free water connections\n• MGNREGA: 100 days guaranteed work\n\n**Requirements to fulfill:**\n• Complete pending document verification\n• Update asset mapping details\n• Submit community verification forms\n\nWould you like me to help you with the application process for any specific scheme?`;
    }
    
    if (lowerQuery.includes('document') || lowerQuery.includes('verify')) {
      return `For better document verification success:\n\n**Technical Requirements:**\n• File size: 2-10 MB\n• Format: PDF preferred\n• Resolution: 300 DPI minimum\n• Color: Full color scans\n\n**Content Requirements:**\n• All text clearly readable\n• Official seals visible\n• Complete information filled\n• Witness signatures where needed\n\n**Current Status:**\n• Verified: ${documents.filter(d => d.status === 'verified').length} documents\n• Pending: ${documents.filter(d => d.status === 'pending').length} documents\n• Success Rate: ${Math.round((documents.filter(d => d.status === 'verified').length / documents.length) * 100)}%`;
    }
    
    return `I understand you're asking about "${userQuery}". As your AI assistant for FRA and government schemes, I can help you with:\n\n• **Scheme Recommendations** - Find eligible government programs\n• **Document Guidance** - Improve verification success\n• **Application Support** - Step-by-step assistance\n• **Compliance Checks** - Ensure all requirements are met\n• **Deadline Tracking** - Never miss important dates\n\nPlease feel free to ask more specific questions about any of these areas!`;
  };

  const getPriorityColor = (priority: AIInsight['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getCategoryIcon = (category: AIInsight['category']) => {
    switch (category) {
      case 'eligibility': return <Award className="w-5 h-5" />;
      case 'optimization': return <TrendingUp className="w-5 h-5" />;
      case 'compliance': return <FileText className="w-5 h-5" />;
      case 'opportunity': return <Lightbulb className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              <Sparkles className="w-8 h-8 mr-3" />
              AI Assistant
            </h1>
            <p className="text-purple-100 text-lg">
              Intelligent recommendations for FRA schemes and document optimization
            </p>
          </div>
          <div className="hidden md:block">
            <Bot className="w-16 h-16 text-white opacity-80" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center space-x-2">
            <Brain className="w-6 h-6 text-purple-600" />
            <span className="text-2xl font-bold text-gray-800">{queries.length}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">AI Queries</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center space-x-2">
            <Lightbulb className="w-6 h-6 text-yellow-600" />
            <span className="text-2xl font-bold text-gray-800">{insights.length}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">AI Insights</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6 text-green-600" />
            <span className="text-2xl font-bold text-gray-800">{schemes.filter(s => s.status === 'eligible').length}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">Eligible Schemes</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">85%</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">Eligibility Score</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'chat', label: 'AI Chat', icon: MessageSquare },
              { id: 'insights', label: 'Smart Insights', icon: Brain },
              { id: 'recommendations', label: 'Recommendations', icon: Zap }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'chat' && (
            <div className="space-y-6">
              {/* Chat Input */}
              <div className="flex space-x-4">
                <div className="flex-1">
                  <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask me anything about FRA schemes, document requirements, or eligibility..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    rows={3}
                  />
                </div>
                <button
                  onClick={handleSendQuery}
                  disabled={!query.trim() || isLoading}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Chat History */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {queries.map((q) => (
                  <div key={q.id} className="space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-purple-600 text-white rounded-lg px-4 py-2 max-w-xs">
                        <p className="text-sm">{q.query}</p>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-2xl">
                        <div className="flex items-center space-x-2 mb-2">
                          <Bot className="w-4 h-4 text-purple-600" />
                          <span className="text-xs text-gray-500">{q.timestamp}</span>
                        </div>
                        <div className="text-sm text-gray-800 whitespace-pre-line">{q.response}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="space-y-4">
              {insights.map((insight) => (
                <div key={insight.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-purple-600">
                        {getCategoryIcon(insight.category)}
                      </div>
                      <h3 className="font-semibold text-gray-800">{insight.title}</h3>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(insight.priority)}`}>
                      {insight.priority} priority
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{insight.description}</p>
                  {insight.actionable && (
                    <button className="text-purple-600 text-sm font-medium hover:text-purple-700">
                      Take Action →
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'recommendations' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <Award className="w-8 h-8 text-green-600" />
                    <h3 className="text-lg font-semibold text-green-800">Immediate Actions</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-green-700">
                    <li>• Apply for PM-KISAN before March 31st deadline</li>
                    <li>• Resubmit Individual Land Title with clearer scans</li>
                    <li>• Complete asset verification for 2 pending items</li>
                    <li>• Update profile with latest contact information</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                    <h3 className="text-lg font-semibold text-blue-800">Optimization Tips</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-blue-700">
                    <li>• Scan documents at 300 DPI for better verification</li>
                    <li>• Include witness statements for community rights</li>
                    <li>• Map all water bodies and forest areas accurately</li>
                    <li>• Keep digital copies of all submitted documents</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border border-yellow-200">
                <div className="flex items-center space-x-3 mb-4">
                  <Lightbulb className="w-8 h-8 text-yellow-600" />
                  <h3 className="text-lg font-semibold text-yellow-800">AI-Powered Suggestions</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <h4 className="font-medium text-yellow-800 mb-2">Document Strategy</h4>
                    <p className="text-yellow-700">Focus on community forest rights first - highest success rate for your profile type.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-yellow-800 mb-2">Scheme Priority</h4>
                    <p className="text-yellow-700">PM-KISAN offers immediate benefits. Apply now to secure ₹2,000 first installment.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-yellow-800 mb-2">Timeline Optimization</h4>
                    <p className="text-yellow-700">Complete all pending tasks within 30 days to maximize scheme eligibility.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}