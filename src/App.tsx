import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Activity, ClipboardCheck, Info } from 'lucide-react';
import SpiralTest from './components/SpiralTest';
import SymptomChecker from './components/SymptomChecker';
import AnalysisDashboard from './components/AnalysisDashboard';
import { motion } from 'motion/react';

export default function App() {
  const [symptoms, setSymptoms] = useState<Record<string, boolean>>({});
  const [spiralScore, setSpiralScore] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState('info');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Brain className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">ParkiCheck</h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm font-medium text-slate-500">
            <span className="px-3 py-1 bg-slate-100 rounded-full">Screening Tool</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="grid grid-cols-4 w-full max-w-2xl bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
              <TabsTrigger value="info" className="rounded-lg data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
                <Info className="w-4 h-4 mr-2 hidden sm:inline" /> Info
              </TabsTrigger>
              <TabsTrigger value="spiral" className="rounded-lg data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
                <Activity className="w-4 h-4 mr-2 hidden sm:inline" /> Spiral
              </TabsTrigger>
              <TabsTrigger value="symptoms" className="rounded-lg data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
                <ClipboardCheck className="w-4 h-4 mr-2 hidden sm:inline" /> Symptoms
              </TabsTrigger>
              <TabsTrigger value="results" className="rounded-lg data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
                <Activity className="w-4 h-4 mr-2 hidden sm:inline" /> Results
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="info">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <h2 className="text-3xl font-bold text-slate-900">Welcome to ParkiCheck</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  ParkiCheck is a non-diagnostic screening tool designed to help you identify early signs of Parkinson's disease and monitor motor control.
                </p>
                
                <div className="grid gap-4">
                  <div className="flex gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                      <Activity className="text-white w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-900">Spiral Test</h3>
                      <p className="text-sm text-blue-700">Analyze hand tremors and motor precision through digital drawing.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 p-4 rounded-xl bg-purple-50 border border-purple-100">
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shrink-0">
                      <ClipboardCheck className="text-white w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-purple-900">Symptom Checker</h3>
                      <p className="text-sm text-purple-700">A standardized questionnaire for common early warning signs.</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                  <p className="text-sm text-amber-800 font-medium flex items-center gap-2">
                    <Info className="w-4 h-4" /> Important Note
                  </p>
                  <p className="text-xs text-amber-700 mt-1">
                    This tool uses AI to provide insights based on your inputs. It is intended for informational purposes and should not replace professional medical advice.
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  <h3 className="text-xl font-semibold text-slate-800">About Parkinson's Disease</h3>
                  <p className="text-sm text-slate-600">
                    Parkinson's disease is a progressive disorder that affects the nervous system and the parts of the body controlled by the nerves. Symptoms start slowly. The first symptom may be a barely noticeable tremor in just one hand.
                  </p>
                  <ul className="text-sm text-slate-600 list-disc pl-5 space-y-1">
                    <li>Tremors are common, but the disorder also commonly causes stiffness or slowing of movement.</li>
                    <li>In the early stages, your face may show little or no expression.</li>
                    <li>Your arms may not swing when you walk.</li>
                    <li>Your speech may become soft or slurred.</li>
                  </ul>
                </div>

                <button 
                  onClick={() => setActiveTab('spiral')}
                  className="w-full bg-slate-900 text-white py-4 rounded-xl font-semibold hover:bg-slate-800 transition-colors"
                >
                  Start Assessment
                </button>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="spiral">
            <SpiralTest onComplete={setSpiralScore} />
            {spiralScore !== null && (
              <div className="mt-8 flex justify-center">
                <button 
                  onClick={() => setActiveTab('symptoms')}
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                >
                  Next: Symptom Checker
                </button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="symptoms">
            <SymptomChecker symptoms={symptoms} setSymptoms={setSymptoms} />
            <div className="mt-8 flex justify-center">
              <button 
                onClick={() => setActiveTab('results')}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                View Results & Analysis
              </button>
            </div>
          </TabsContent>

          <TabsContent value="results">
            <AnalysisDashboard symptoms={symptoms} spiralScore={spiralScore} />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-slate-200 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-sm">
          <p>© 2026 ParkiCheck. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
