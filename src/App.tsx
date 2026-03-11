import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Megaphone, Presentation, Target, ArrowLeft, Sparkles, Trash2, Loader2 } from 'lucide-react';
import Markdown from 'react-markdown';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

type Feature = 'dashboard' | 'campaign' | 'pitch' | 'scoring';

export default function App() {
  const [currentFeature, setCurrentFeature] = useState<Feature>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white py-6 px-8 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentFeature('dashboard')}>
            <Sparkles className="w-8 h-8" />
            <h1 className="text-2xl font-bold tracking-tight">MarketAI Suite</h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <button onClick={() => setCurrentFeature('campaign')} className="hover:text-indigo-200 transition-colors">Campaigns</button>
            <button onClick={() => setCurrentFeature('pitch')} className="hover:text-indigo-200 transition-colors">Pitches</button>
            <button onClick={() => setCurrentFeature('scoring')} className="hover:text-indigo-200 transition-colors">Lead Scoring</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-4 md:p-8">
        {currentFeature === 'dashboard' && <Dashboard onSelect={setCurrentFeature} />}
        {currentFeature === 'campaign' && <CampaignForm onBack={() => setCurrentFeature('dashboard')} />}
        {currentFeature === 'pitch' && <PitchForm onBack={() => setCurrentFeature('dashboard')} />}
        {currentFeature === 'scoring' && <ScoringForm onBack={() => setCurrentFeature('dashboard')} />}
      </main>
    </div>
  );
}

function Dashboard({ onSelect }: { onSelect: (feature: Feature) => void }) {
  const features = [
    {
      id: 'campaign' as const,
      title: 'Marketing Campaign',
      description: 'Generate comprehensive campaign objectives, content ideas, and ad copy variations.',
      icon: <Megaphone className="w-10 h-10 text-[#667eea]" />,
    },
    {
      id: 'pitch' as const,
      title: 'Sales Pitch',
      description: 'Create compelling elevator pitches, value propositions, and differentiators.',
      icon: <Presentation className="w-10 h-10 text-[#764ba2]" />,
    },
    {
      id: 'scoring' as const,
      title: 'Lead Scoring',
      description: 'Predictive lead scoring with detailed reasoning and conversion probability.',
      icon: <Target className="w-10 h-10 text-emerald-500" />,
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid md:grid-cols-3 gap-8 mt-4 md:mt-8"
    >
      {features.map((feature) => (
        <div 
          key={feature.id}
          onClick={() => onSelect(feature.id)}
          className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group"
        >
          <div className="bg-slate-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {feature.icon}
          </div>
          <h2 className="text-xl font-semibold mb-3">{feature.title}</h2>
          <p className="text-slate-500 leading-relaxed">{feature.description}</p>
        </div>
      ))}
    </motion.div>
  );
}

function CampaignForm({ onBack }: { onBack: () => void }) {
  const [product, setProduct] = useState('');
  const [audience, setAudience] = useState('');
  const [platform, setPlatform] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !audience || !platform) return;
    
    setLoading(true);
    setResult('');
    try {
      const prompt = `Generate a marketing campaign for the following:
Product: ${product}
Target Audience: ${audience}
Platform: ${platform}

Please provide:
1. Campaign objectives
2. 5 content ideas
3. 3 ad copy variations
4. Call to Actions (CTAs)`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
      });
      setResult(response.text || 'No response generated.');
    } catch (error) {
      console.error(error);
      setResult('An error occurred while generating the campaign.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setProduct('');
    setAudience('');
    setPlatform('');
    setResult('');
  };

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <Megaphone className="w-6 h-6 text-[#667eea]" />
            <h2 className="text-2xl font-semibold">Marketing Campaign</h2>
          </div>
          
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
              <input 
                type="text" 
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. AI-powered email marketing platform"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Target Audience</label>
              <input 
                type="text" 
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Small business owners"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Marketing Platform</label>
              <input 
                type="text" 
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Instagram"
                required
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <button 
                type="submit" 
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white py-2.5 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                Generate
              </button>
              <button 
                type="button" 
                onClick={handleClear}
                className="px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-5 h-5" />
                Clear
              </button>
            </div>
          </form>
        </div>
        
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
          <h3 className="text-lg font-semibold mb-4 text-slate-800 border-b pb-2">Results</h3>
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin mb-4 text-indigo-500" />
              <p>Generating your campaign...</p>
            </div>
          ) : result ? (
            <div className="prose prose-slate prose-sm max-w-none markdown-body">
              <Markdown>{result}</Markdown>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-400 text-center">
              <p>Fill out the form and click generate to see your campaign here.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function PitchForm({ onBack }: { onBack: () => void }) {
  const [product, setProduct] = useState('');
  const [customer, setCustomer] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !customer) return;
    
    setLoading(true);
    setResult('');
    try {
      const prompt = `Generate a sales pitch for the following:
Product: ${product}
Customer Persona: ${customer}

Please provide:
1. A 30-second elevator pitch
2. Value proposition
3. Key differentiators
4. Call to Action (CTA)`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
      });
      setResult(response.text || 'No response generated.');
    } catch (error) {
      console.error(error);
      setResult('An error occurred while generating the pitch.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setProduct('');
    setCustomer('');
    setResult('');
  };

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <Presentation className="w-6 h-6 text-[#764ba2]" />
            <h2 className="text-2xl font-semibold">Sales Pitch</h2>
          </div>
          
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
              <input 
                type="text" 
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Cloud-based inventory management system"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Customer Persona</label>
              <input 
                type="text" 
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Fortune 500 Operations Director"
                required
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <button 
                type="submit" 
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white py-2.5 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                Generate
              </button>
              <button 
                type="button" 
                onClick={handleClear}
                className="px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-5 h-5" />
                Clear
              </button>
            </div>
          </form>
        </div>
        
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
          <h3 className="text-lg font-semibold mb-4 text-slate-800 border-b pb-2">Results</h3>
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin mb-4 text-indigo-500" />
              <p>Crafting your pitch...</p>
            </div>
          ) : result ? (
            <div className="prose prose-slate prose-sm max-w-none markdown-body">
              <Markdown>{result}</Markdown>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-400 text-center">
              <p>Fill out the form and click generate to see your pitch here.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ScoringForm({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const [need, setNeed] = useState('');
  const [urgency, setUrgency] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !budget || !need || !urgency) return;
    
    setLoading(true);
    setResult('');
    try {
      const prompt = `Perform a predictive lead score for the following prospect:
Lead Name: ${name}
Budget Quality: ${budget}
Business Need: ${need}
Urgency Level: ${urgency}

Please provide:
1. A score out of 100
2. Detailed reasoning for the score
3. A probability of conversion percentage`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
      });
      setResult(response.text || 'No response generated.');
    } catch (error) {
      console.error(error);
      setResult('An error occurred while scoring the lead.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setName('');
    setBudget('');
    setNeed('');
    setUrgency('');
    setResult('');
  };

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-6 h-6 text-emerald-500" />
            <h2 className="text-2xl font-semibold">Lead Scoring</h2>
          </div>
          
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Lead Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Acme Corp"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Budget Quality</label>
              <input 
                type="text" 
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. $150k"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Business Need</label>
              <input 
                type="text" 
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Specific retention needs"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Urgency Level</label>
              <input 
                type="text" 
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. High urgency"
                required
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <button 
                type="submit" 
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white py-2.5 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                Generate
              </button>
              <button 
                type="button" 
                onClick={handleClear}
                className="px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-5 h-5" />
                Clear
              </button>
            </div>
          </form>
        </div>
        
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
          <h3 className="text-lg font-semibold mb-4 text-slate-800 border-b pb-2">Results</h3>
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin mb-4 text-indigo-500" />
              <p>Analyzing lead...</p>
            </div>
          ) : result ? (
            <div className="prose prose-slate prose-sm max-w-none markdown-body">
              <Markdown>{result}</Markdown>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-400 text-center">
              <p>Fill out the form and click generate to see the lead score here.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
