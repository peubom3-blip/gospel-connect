
export interface Musician {
  id: string;
  name: string;
  instrument: string;
  city: string;
  state: string;
  photo: string;
  whatsapp: string;
  instagram: string;
  bio: string;
  youtubeId?: string;
}

export const INSTRUMENTS = [
  "Guitarrista",
  "Tecladista",
  "Baterista",
  "Baixista",
  "Vocalista",
  "Violonista",
  "Saxofonista"
];

export const STATES = [
  "SP", "RJ", "MG", "PR", "RS", "BA", "SC"
];

export const MOCK_MUSICIANS: Musician[] = [
  {
    id: "1",
    name: "Gabriel Silva",
    instrument: "Guitarrista",
    city: "São Paulo",
    state: "SP",
    photo: "https://picsum.photos/seed/101/400/500",
    whatsapp: "5511999999999",
    instagram: "gabrielsilva_musica",
    bio: "Músico com 10 anos de experiência em ministérios de louvor. Especialista em timbres ambientes e solos melódicos.",
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: "2",
    name: "Ana Oliveira",
    instrument: "Vocalista",
    city: "Rio de Janeiro",
    state: "RJ",
    photo: "https://picsum.photos/seed/102/400/500",
    whatsapp: "5521988888888",
    instagram: "ana_vocal_gospel",
    bio: "Cantora e líder de louvor há 5 anos. Paixão por ministrar a palavra através do canto.",
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: "3",
    name: "Lucas Santos",
    instrument: "Baterista",
    city: "Curitiba",
    state: "PR",
    photo: "https://picsum.photos/seed/103/400/500",
    whatsapp: "5541977777777",
    instagram: "lucas_drums_gospel",
    bio: "Ritmo e precisão a serviço do Reino. Experiência em gravações ao vivo e turnês.",
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: "4",
    name: "Ricardo Mendes",
    instrument: "Tecladista",
    city: "Belo Horizonte",
    state: "MG",
    photo: "https://picsum.photos/seed/104/400/500",
    whatsapp: "5531966666666",
    instagram: "ricardo_keys",
    bio: "Pianista clássico de formação, hoje dedicado ao worship contemporâneo. Designer de patches.",
    youtubeId: "dQw4w9WgXcQ"
  }
];
