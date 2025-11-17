import type { SubjectResult } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface ResultsTableProps {
  results: SubjectResult[];
}

function getGradeColor(grade: number): string {
    if (grade >= 80) return 'text-accent'; 
    if (grade >= 50) return 'text-foreground';
    return 'text-destructive';
}

export default function ResultsTable({ results }: ResultsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[40%]">Subject</TableHead>
          <TableHead className="text-center">Grade (%)</TableHead>
          <TableHead className="text-right">Remarks</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {results.map((result) => (
          <TableRow key={result.subject}>
            <TableCell className="font-medium">{result.subject}</TableCell>
            <TableCell className={`text-center font-semibold ${getGradeColor(result.grade)}`}>
              {result.grade}
            </TableCell>
            <TableCell className="text-right">{result.remarks}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
