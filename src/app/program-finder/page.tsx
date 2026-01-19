"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { personalizedProgramRecommendation, type PersonalizedProgramRecommendationOutput } from '@/ai/flows/personalized-program-recommendation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, Sparkles } from 'lucide-react';

const formSchema = z.object({
  academicBackground: z.string().min(20, "Please provide more details about your academic background."),
  interests: z.string().min(10, "Please provide more details about your interests."),
  destinationCountry: z.string().min(2, "Destination country is required."),
});

type ProgramFinderFormValues = z.infer<typeof formSchema>;

export default function ProgramFinderPage() {
  const [recommendation, setRecommendation] = useState<PersonalizedProgramRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ProgramFinderFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      academicBackground: '',
      interests: '',
      destinationCountry: '',
    },
  });

  async function onSubmit(values: ProgramFinderFormValues) {
    setIsLoading(true);
    setRecommendation(null);
    setError(null);
    try {
      const result = await personalizedProgramRecommendation(values);
      setRecommendation(result);
    } catch (e) {
      setError("Failed to get recommendations. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
       <div className="grid md:grid-cols-2 gap-16">
        <div>
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-primary flex items-center gap-2">
                <Lightbulb /> Personalized Program Finder
              </CardTitle>
              <CardDescription className="text-lg">Let our RM-bot find the perfect program for you.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="academicBackground"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Academic Background</FormLabel>
                        <FormControl>
                          <Textarea rows={4} placeholder="e.g., Bachelor's in Business Administration, 3.5 GPA, with projects in marketing..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="interests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Interests & Career Goals</FormLabel>
                        <FormControl>
                          <Textarea rows={4} placeholder="e.g., Interested in data analytics, digital marketing, and RM-bot. Aiming for a career as a data scientist." {...field} />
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
                        <FormLabel>Desired Destination Country</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Canada, UK, Germany" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? 'Finding Programs...' : 'Get Recommendations'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 md:mt-0">
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2"><Sparkles className="text-accent"/> RM-bot Recommendations</h2>
            <div className="p-6 rounded-lg bg-card border min-h-[400px]">
                {isLoading && (
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-20 w-full" />
                        <Skeleton className="h-8 w-1/2" />
                        <Skeleton className="h-16 w-full" />
                    </div>
                )}
                 {error && <p className="text-destructive">{error}</p>}
                 {!isLoading && !recommendation && !error && (
                    <div className="text-center text-muted-foreground pt-16">
                        <p>Your personalized program recommendations will appear here.</p>
                    </div>
                 )}
                {recommendation && (
                    <Accordion type="single" collapsible defaultValue="item-0">
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold">Recommended Programs:</h3>
                            <p className="text-muted-foreground whitespace-pre-line">{recommendation.programRecommendations}</p>
                            
                            <h3 className="text-xl font-semibold mt-6">Reasoning:</h3>
                             <p className="text-muted-foreground whitespace-pre-line">{recommendation.reasoning}</p>
                        </div>
                    </Accordion>
                )}
            </div>
        </div>
       </div>
    </div>
  );
}
