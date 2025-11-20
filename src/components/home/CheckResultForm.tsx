"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { checkResult } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, KeyRound, User, Calendar } from "lucide-react";

const initialState = {
  message: "",
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Checking..." : "Check Result"}
      {!pending && <ArrowRight className="ml-2 h-4 w-4" />}
    </Button>
  );
}

export default function CheckResultForm() {
  const [state, formAction] = useActionState(checkResult, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="studentId">Student ID</Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="studentId"
            name="studentId"
            placeholder="e.g., JHS12345"
            required
            className="pl-10"
          />
        </div>
        {state?.errors?.studentId && (
          <p className="text-sm font-medium text-destructive">
            {state.errors.studentId[0]}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="pin">PIN / Access Code</Label>
        <div className="relative">
          <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="pin"
            name="pin"
            type="password"
            placeholder="••••••••"
            required
            className="pl-10"
          />
        </div>
        {state?.errors?.pin && (
          <p className="text-sm font-medium text-destructive">
            {state.errors.pin[0]}
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="semester">Semester</Label>
          <Select name="semester" required>
            <SelectTrigger id="semester">
              <SelectValue placeholder="Select semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="first">First Semester</SelectItem>
              <SelectItem value="second">Second Semester</SelectItem>
            </SelectContent>
          </Select>
          {state?.errors?.semester && (
            <p className="text-sm font-medium text-destructive">
              {state.errors.semester[0]}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Academic Year</Label>
          <Select name="year" required>
            <SelectTrigger id="year">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024-2025">2024/2025</SelectItem>
              <SelectItem value="2023-2024">2023/2024</SelectItem>
              <SelectItem value="2022-2023">2022/2023</SelectItem>
              <SelectItem value="2021-2022">2021/2022</SelectItem>
            </SelectContent>
          </Select>
          {state?.errors?.year && (
            <p className="text-sm font-medium text-destructive">
              {state.errors.year[0]}
            </p>
          )}
        </div>
      </div>
      <SubmitButton />
    </form>
  );
}
