import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, BrainCircuit, Loader2, Share2 } from 'lucide-react';
import { analyzeSymptoms } from '@/src/lib/gemini';
import { motion } from 'motion/react';

interface AnalysisDashboardProps {
  symptoms: Record<string, boolean>;
  spiralScore: number | null;
}

export default function AnalysisDashboard({ symptoms, spiralScore }: AnalysisDashboardProps) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const symptomCount = Object.values(symptoms).filter(Boolean).length;

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeSymptoms(symptoms, spiralScore || 100);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-blue-500" />
            Assessment Summary
          </CardTitle>
          <CardDescription>
            Review your results and get an AI-powered preliminary analysis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-sm text-blue-600 font-medium">Symptoms Flagged</p>
              <p className="text-3xl font-bold text-blue-900">{symptomCount}</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
              <p className="text-sm text-purple-600 font-medium">Spiral Smoothness</p>
              <p className="text-3xl font-bold text-purple-900">
                {spiralScore !== null ? `${spiralScore.toFixed(1)}%` : 'N/A'}
              </p>
            </div>
          </div>

          <Alert variant="destructive" className="bg-amber-50 border-amber-200 text-amber-900">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertTitle className="text-amber-800">Medical Disclaimer</AlertTitle>
            <AlertDescription className="text-amber-700">
              This application is for educational and screening purposes only. It is NOT a diagnostic tool. 
              If you have concerns about your health, please consult a qualified medical professional.
            </AlertDescription>
          </Alert>

          {!analysis && (
            <Button 
              onClick={handleAnalyze} 
              className="w-full py-6 text-lg" 
              disabled={loading || (symptomCount === 0 && spiralScore === null)}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Results...
                </>
              ) : (
                'Generate AI Analysis'
              )}
            </Button>
          )}

          {analysis && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-gray-50 rounded-xl border border-gray-200 prose prose-blue max-w-none"
            >
              <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-blue-600" />
                AI Insights
              </h4>
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {analysis}
              </div>
              <div className="mt-6 flex justify-end">
                <Button variant="outline" size="sm" className="flex items-center gap-2" onClick={() => window.print()}>
                  <Share2 className="w-4 h-4" /> Export Results
                </Button>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
