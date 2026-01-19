"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { partnerSchema, type PartnerFormValues } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Handshake } from 'lucide-react';


export default function BecomeAPartnerPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const form = useForm<PartnerFormValues>({
        resolver: zodResolver(partnerSchema),
        defaultValues: {
            fullName: '',
            agencyName: '',
            country: '',
            email: '',
            phone: '',
            howDidYouHear: '',
            referralsPerMonth: '',
            consent: false,
        },
    });

    function onSubmit(values: PartnerFormValues) {
        console.log(values);
        setIsSubmitted(true);
    }
    
    if (isSubmitted) {
        return (
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 flex items-center justify-center">
            <Card className="max-w-lg w-full text-center p-8 shadow-2xl">
                <Handshake className="h-16 w-16 text-primary mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-primary">Welcome Aboard!</h1>
                <p className="mt-4 text-foreground/80">
                    Thank you for your interest in partnering with RealMoves Connect. We've received your information and our partnership team will contact you shortly with onboarding details.
                </p>
                <Button onClick={() => setIsSubmitted(false)} className="mt-6">Back to Form</Button>
            </Card>
          </div>
        );
      }

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
      <Card className="max-w-3xl mx-auto shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl md:text-4xl font-bold text-primary">Become a Recruiter Partner</CardTitle>
          <CardDescription className="text-lg">Join our network! Refer qualified clients and earn competitive commissions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                 <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jane Smith" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="agencyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Agency/Organization Name (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Smith Educational Consult" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Nigeria" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="e.g., jane.smith@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="+234 000 000 0000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="howDidYouHear"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>How did you hear about us?</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a source" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="linkedin">LinkedIn</SelectItem>
                                <SelectItem value="facebook">Facebook</SelectItem>
                                <SelectItem value="conference">Conference/Event</SelectItem>
                                <SelectItem value="referral">Referral</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
              </div>
               <FormField
                    control={form.control}
                    name="referralsPerMonth"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Estimated Number of Referrals per Month</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a range" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="1-5">1-5</SelectItem>
                                <SelectItem value="6-10">6-10</SelectItem>
                                <SelectItem value="11-20">11-20</SelectItem>
                                <SelectItem value="20+">20+</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
              <div className="space-y-2">
                    <Label htmlFor="documents">Upload ID or Business Card (Optional)</Label>
                    <Input id="documents" type="file" disabled />
                    <p className="text-sm text-muted-foreground">File upload is for demonstration only.</p>
                </div>
               <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                       I agree to the Recruiter Partner terms and conditions.
                      </FormLabel>
                       <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Joining...' : 'Join Partner Network'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
