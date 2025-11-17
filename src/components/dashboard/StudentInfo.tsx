import type { StudentData } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface StudentInfoProps {
  student: Omit<StudentData, 'results' | 'overallComments' | 'status' | 'position'>;
}

export default function StudentInfo({ student }: StudentInfoProps) {
  const studentPhoto = PlaceHolderImages.find(p => p.id === 'student-photo');

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 border-b pb-6">
      <div className="relative h-32 w-32 shrink-0 rounded-full overflow-hidden border-4 border-primary shadow-md">
        {studentPhoto && (
          <Image
            src={studentPhoto.imageUrl}
            alt={`${student.studentName}'s photo`}
            fill
            className="object-cover"
            data-ai-hint={studentPhoto.imageHint}
            sizes="128px"
          />
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2 text-center sm:text-left w-full">
        <div className="col-span-2 sm:col-span-3">
          <h1 className="text-3xl font-bold text-primary">{student.studentName}</h1>
        </div>
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Student ID</p>
          <p className="font-medium">{student.studentId}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Class</p>
          <p className="font-medium">{student.className}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Term</p>
          <p className="font-medium">{student.term}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Year</p>
          <p className="font-medium">{student.year}</p>
        </div>
      </div>
    </div>
  );
}
