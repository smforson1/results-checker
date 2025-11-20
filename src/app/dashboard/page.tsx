'use client';

import { mockStudentData } from '@/lib/data';
import StudentInfo from '@/components/dashboard/StudentInfo';
import ResultsTable from '@/components/dashboard/ResultsTable';
import AIPersonalization from '@/components/dashboard/AIPersonalization';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Printer } from 'lucide-react';
import { Suspense, useRef } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { generatePdf } from '@/lib/pdf';

export default function DashboardPage() {
  const studentData = mockStudentData;
  const resultsRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    generatePdf(resultsRef.current);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Card className="shadow-lg" ref={resultsRef}>
        <CardContent className="p-6">
          <StudentInfo student={studentData} />
          
          <div className="my-8">
            <ResultsTable results={studentData.results} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mt-4 p-4 bg-secondary rounded-lg">
            <div>
              <span className="font-semibold">Overall Comments: </span>
              <span className="text-muted-foreground">{studentData.overallComments}</span>
            </div>
            <div>
              <span className="font-semibold">Status: </span>
              <span className={studentData.status === 'Passed' ? 'text-accent font-bold' : 'text-destructive font-bold'}>
                {studentData.status}
              </span>
            </div>
            <div>
              <span className="font-semibold">Class Position: </span>
              <span className="text-muted-foreground">{studentData.position}</span>
            </div>
          </div>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-end">
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              Print Result
            </Button>
            <Button onClick={handleDownloadPdf}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>
      
          {/* <div className="mt-12">
        <Suspense fallback={<AIPersonalizationSkeleton />}>
          <AIPersonalization student={studentData} />
        </Suspense>
      </div> */}
    </div>
  );
}

function AIPersonalizationSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-64" />
        </div>
        <Skeleton className="h-4 w-3/4 mb-6" />
        <div className="space-y-6">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      </CardContent>
    </Card>
  )
}
