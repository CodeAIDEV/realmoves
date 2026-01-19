"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { estimateCommission, type CommissionEstimationOutput } from '@/ai/flows/commission-estimation-tool';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from "@/components/ui/progress"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Calculator, DollarSign, Target, Sparkles, TrendingUp } from 'lucide-react';

const formSchema = z.object({
  programOfInterest: z.string().min(3, "Program of interest is required."),
  destinationCountry: z.string().min(2, "Destination country is required."),
  studentGPA: z.coerce.number().min(0).max(4.0, "GPA must be between 0.0 and 4.0."),
  studentQualifications: z.string().min(20, "Please provide more details about the student's qualifications."),
});

type EstimatorFormValues = z.infer<typeof formSchema>;

export default function CommissionEstimatorPage() {
  const [estimation, setEstimation] = useState<CommissionEstimationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<EstimatorFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      programOfInterest: '',
      destinationCountry: '',
      studentGPA: 3.0,
      studentQualifications: '',
    },
  });

  async function onSubmit(values: EstimatorFormValues) {
    setIsLoading(true);
    setEstimation(null);
    setError(null);
    try {
      const result = await estimateCommission(values);
      setEstimation(result);
    } catch (e) {
      setError("Failed to get estimation. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-primary flex items-center gap-2">
                <Calculator /> Commission Estimator Tool
              </CardTitle>
              <CardDescription className="text-lg">For Recruiter Partners: Estimate your potential earnings.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="programOfInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Program of Interest</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., PhD in Artificial Intelligence" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="destinationCountry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Destination Country</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., USA" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="studentGPA"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Student GPA (on 4.0 scale)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="studentQualifications"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Student Qualifications & Experience</FormLabel>
                        <FormControl>
                          <Textarea rows={4} placeholder="e.g., Published 2 research papers, 3 years of work experience at a tech company..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? 'Estimating...' : 'Estimate Commission'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 lg:mt-0">
          <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2"><Sparkles className="text-accent" /> AI Estimation Results</h2>
           <div className="p-6 rounded-lg bg-card border min-h-[400px]">
                {isLoading && (
                    <div className="space-y-4">
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-24 w-full" />
                    </div>
                )}
                {error && <p className="text-destructive">{error}</p>}
                {!isLoading && !estimation && !error && (
                    <div className="text-center text-muted-foreground pt-16">
                        <p>Your commission estimation will appear here.</p>
                    </div>
                 )}
                {estimation && (
                    <div className="space-y-6">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Estimated Commission</CardTitle>
                                <DollarSign className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">${estimation.estimatedCommission.toLocaleString()}</div>
                                <p className="text-xs text-muted-foreground">Based on a 10% commission rate</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Acceptance Probability</CardTitle>
                                <Target className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{(estimation.acceptanceProbability * 100).toFixed(0)}%</div>
                                <Progress value={estimation.acceptanceProbability * 100} className="w-full mt-2" />
                            </CardContent>
                        </Card>
                         <Card className="bg-primary/5">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Suggested Improvements</CardTitle>
                                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-line text-sm text-foreground/80">{estimation.suggestedImprovements}</p>
                            </CardContent>
                        </Card>
                    </div>
                )}
           </div>
        </div>
      </div>
    </div>
  );
}
