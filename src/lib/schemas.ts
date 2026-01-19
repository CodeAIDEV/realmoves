"use client"
import { z } from "zod";

export const applySchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  country: z.string().min(2, { message: "Country is required." }),
  programOfInterest: z.string().min(3, { message: "Program of interest is required." }),
  destinationCountry: z.string().min(2, { message: "Destination country is required." }),
  referralCode: z.string().optional(),
  consent: z.boolean().refine(val => val === true, { message: "You must agree to the terms and conditions." }),
});

export type ApplyFormValues = z.infer<typeof applySchema>;


export const partnerSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  agencyName: z.string().optional(),
  country: z.string().min(2, { message: "Country is required." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  howDidYouHear: z.string().min(2, { message: "This field is required." }),
  referralsPerMonth: z.string().min(1, { message: "Please estimate your referrals." }),
  consent: z.boolean().refine(val => val === true, { message: "You must agree to the terms and conditions." }),
});

export type PartnerFormValues = z.infer<typeof partnerSchema>;
