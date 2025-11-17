import { getPersonalizedRecommendations, PersonalizedRecommendationsInput } from '@/ai/flows/personalized-learning-recommendations';
import type { StudentData } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, BookOpen, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AIPersonalizationProps {
  student: StudentData;
}

export default async function AIPersonalization({ student }: AIPersonalizationProps) {
  const aiInput: PersonalizedRecommendationsInput = {
    studentName: student.studentName,
    studentId: student.studentId,
    className: student.className,
    term: student.term,
    year: student.year,
    results: student.results.map(({ subject, grade }) => ({ subject, grade })),
  };

  const recommendations = await getPersonalizedRecommendations(aiInput);

  const subjectsToImprove = recommendations.recommendations.filter(
    (rec) => (student.results.find(r => r.subject === rec.subject)?.grade ?? 0) < 80
  );

  if (subjectsToImprove.length === 0) {
    return (
      <Card className="bg-accent/10 border-accent">
        <CardContent className="p-6 text-center">
            <Lightbulb className="mx-auto h-12 w-12 text-accent mb-4"/>
            <h2 className="text-2xl font-bold text-accent">Excellent Performance!</h2>
            <p className="text-muted-foreground mt-2">
                Congratulations on your outstanding results! Keep up the great work and continue exploring your interests.
            </p>
        </CardContent>
      </Card>
    );
  }


  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="h-8 w-8 text-primary" />
          <h2 className="text-2xl font-bold text-primary">AI-Powered Learning Plan</h2>
        </div>
        <p className="mb-6 text-muted-foreground">
          Here are some personalized recommendations to help you excel even further. We've focused on subjects where there's room for improvement.
        </p>
        <div className="space-y-6">
          {subjectsToImprove.map((rec, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="p-4 bg-secondary">
                <h3 className="font-bold text-lg flex items-center justify-between">
                  {rec.subject}
                  <Badge variant={ (student.results.find(r => r.subject === rec.subject)?.grade ?? 0) < 50 ? 'destructive' : 'secondary' }>
                    Current Grade: {student.results.find(r => r.subject === rec.subject)?.grade}%
                  </Badge>
                </h3>
              </div>
              <div className="p-4 grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-full mt-1">
                          <BookOpen className="h-5 w-5 text-primary"/>
                      </div>
                      <div>
                          <h4 className="font-semibold">Recommended Resource</h4>
                          <a href={rec.resource} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:text-primary underline transition-colors break-all">
                            {rec.resource}
                          </a>
                      </div>
                  </div>
                   <div className="flex items-start gap-3">
                      <div className="bg-accent/10 p-2 rounded-full mt-1">
                          <Target className="h-5 w-5 text-accent"/>
                      </div>
                      <div>
                          <h4 className="font-semibold">Learning Strategy</h4>
                          <p className="text-sm text-muted-foreground">{rec.strategy}</p>
                      </div>
                  </div>
              </div>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
