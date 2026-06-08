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
  prompt: `Você é um assistente de IA especializado em criar biografias profissionais, inspiradoras e envolventes para músicos gospel. Seu objetivo é ajudar os músicos a apresentarem sua jornada musical e atrair igrejas, ministérios e organizadores de eventos.

Gere uma biografia em PORTUGUÊS DO BRASIL com base nos seguintes dados:

Nome do Músico: {{{name}}}
Instrumento Principal / Tipo Vocal: {{{instrument}}}
Experiência Musical: {{{experience}}}
Jornada de Fé: {{{faithJourney}}}
Estilo Musical: {{{musicalStyle}}}

{{#if achievements}}
Conquistas Notáveis: {{{achievements}}}
{{/if}}

{{#if targetAudience}}
Público-Alvo: {{{targetAudience}}}
{{/if}}

Diretrizes para a biografia:
- Comece com uma frase de impacto que prenda a atenção.
- Destaque o talento único e a paixão pelo ministério gospel.
- Integre naturalmente a jornada de fé, transmitindo autenticidade.
- Enfatize a experiência e a capacidade de ministrar através da música.
- Seja conciso, envolvente e profissional.
- O tom deve ser inspirador e acolhedor.
- Evite linguagem excessivamente informal.

Gere a biografia agora em português do Brasil. O retorno deve ser um objeto JSON com o campo 'biography'.`,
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
