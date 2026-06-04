'use server';
/**
 * @fileOverview An AI agent that helps musicians craft a compelling professional biography.
 *
 * - generateMusicianBio - A function that handles the biography generation process.
 * - MusicianBioGeneratorInput - The input type for the generateMusicianBio function.
 * - MusicianBioGeneratorOutput - The return type for the generateMusicianBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MusicianBioGeneratorInputSchema = z.object({
  name: z.string().describe("The musician's full name."),
  instrument: z.string().describe("The musician's primary instrument or vocal type."),
  experience: z.string().describe("A description of the musician's musical experience, including years played, notable performances, or previous engagements."),
  faithJourney: z.string().describe("A brief overview of the musician's faith journey and how it intertwines with their music."),
  musicalStyle: z.string().describe("The musician's primary musical style within the gospel genre (e.g., contemporary worship, traditional gospel, praise & worship)."),
  achievements: z.string().optional().describe("Any significant achievements, recordings, or collaborations."),
  targetAudience: z.string().optional().describe("The primary audience the biography should appeal to (e.g., churches, ministries, event organizers)."),
});
export type MusicianBioGeneratorInput = z.infer<typeof MusicianBioGeneratorInputSchema>;

const MusicianBioGeneratorOutputSchema = z.object({
  biography: z.string().describe("The generated professional musician's biography."),
});
export type MusicianBioGeneratorOutput = z.infer<typeof MusicianBioGeneratorOutputSchema>;

export async function generateMusicianBio(input: MusicianBioGeneratorInput): Promise<MusicianBioGeneratorOutput> {
  return musicianBioGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'musicianBioGeneratorPrompt',
  input: {schema: MusicianBioGeneratorInputSchema},
  output: {schema: MusicianBioGeneratorOutputSchema},
  prompt: `You are an AI assistant specialized in crafting compelling, professional, inspiring, and engaging biographies for gospel musicians. Your goal is to help musicians effectively showcase their musical journey and attract churches, ministries, and event organizers.

Generate a biography based on the following details:

Musician's Name: {{{name}}}
Primary Instrument/Vocal Type: {{{instrument}}}
Musical Experience: {{{experience}}}
Faith Journey: {{{faithJourney}}}
Musical Style: {{{musicalStyle}}}

{{#if achievements}}
Notable Achievements: {{{achievements}}}
{{/if}}

{{#if targetAudience}}
Target Audience: {{{targetAudience}}}
{{/if}}

Guidelines for the biography:
- Start with a strong hook that captures attention.
- Highlight their unique talent and passion for gospel music.
- Weave in their faith journey naturally, showing authenticity.
- Emphasize their experience and ability to minister through music.
- Keep it concise, engaging, and professional.
- The tone should be inspiring and inviting.
- Avoid overly informal language.

Generate the biography now. Ensure the output is a JSON object with a single field 'biography'.`,
});

const musicianBioGeneratorFlow = ai.defineFlow(
  {
    name: 'musicianBioGeneratorFlow',
    inputSchema: MusicianBioGeneratorInputSchema,
    outputSchema: MusicianBioGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
