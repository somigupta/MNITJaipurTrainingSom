import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ClipboardList } from 'lucide-react';

interface SymptomCheckerProps {
  symptoms: Record<string, boolean>;
  setSymptoms: (symptoms: Record<string, boolean>) => void;
}

const SYMPTOMS_LIST = [
  { id: 'tremor', label: 'Tremor or Shaking', description: 'Do you notice a slight shaking in your fingers, hands, or chin while at rest?' },
  { id: 'micrographia', label: 'Small Handwriting', description: 'Has your handwriting become much smaller or more crowded than it used to be?' },
  { id: 'anosmia', label: 'Loss of Smell', description: 'Have you noticed you can no longer smell certain foods like licorice, pickles, or bananas?' },
  { id: 'sleep', label: 'Trouble Sleeping', description: 'Do you thrash around in bed or act out dreams when you are deeply asleep?' },
  { id: 'movement', label: 'Trouble Moving or Walking', description: 'Do you feel stiff in your body, arms, or legs? Do your arms swing less when you walk?' },
  { id: 'constipation', label: 'Constipation', description: 'Do you have trouble moving your bowels every day?' },
  { id: 'voice', label: 'Soft or Low Voice', description: 'Have other people told you that your voice is very soft or that you sound hoarse?' },
  { id: 'masking', label: 'Masked Face', description: 'Have you been told that you have a serious, depressed, or mad look on your face, even when you are not in a bad mood?' },
  { id: 'dizziness', label: 'Dizziness or Fainting', description: 'Do you feel dizzy or faint when you stand up out of a chair?' },
  { id: 'stooping', label: 'Stooping or Hunching', description: 'Are you not standing up as straight as you used to?' },
];

export default function SymptomChecker({ symptoms, setSymptoms }: SymptomCheckerProps) {
  const toggleSymptom = (id: string) => {
    setSymptoms({
      ...symptoms,
      [id]: !symptoms[id]
    });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-blue-500" />
          Early Signs Questionnaire
        </CardTitle>
        <CardDescription>
          Check any symptoms you have noticed recently. These are common early warning signs.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {SYMPTOMS_LIST.map((symptom, index) => (
          <div key={symptom.id}>
            <div className="flex items-start space-x-3 py-2">
              <Checkbox 
                id={symptom.id} 
                checked={symptoms[symptom.id] || false}
                onCheckedChange={() => toggleSymptom(symptom.id)}
                className="mt-1"
              />
              <div className="grid gap-1.5 leading-none">
                <Label 
                  htmlFor={symptom.id}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {symptom.label}
                </Label>
                <p className="text-sm text-muted-foreground">
                  {symptom.description}
                </p>
              </div>
            </div>
            {index < SYMPTOMS_LIST.length - 1 && <Separator className="my-2" />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
