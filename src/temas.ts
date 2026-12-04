// Los temas del blog. Para añadir uno nuevo, añádelo aquí y en src/content.config.ts
export const TEMAS = {
  meteorologia: { nombre: 'Meteorología', icono: '⛅', color: '#2f7fd1', descripcion: 'Nubes, frentes, estaciones meteorológicas caseras y previsiones.' },
  agapornis: { nombre: 'Agapornis', icono: '🦜', color: '#2e9a4f', descripcion: 'Cuidado, alimentación, mutaciones y el día a día con mis inseparables.' },
  domotica: { nombre: 'Domótica', icono: '🏠', color: '#c97a12', descripcion: 'Home Assistant, sensores, automatizaciones y casa inteligente.' },
  ingenieria: { nombre: 'Ingeniería', icono: '⚙️', color: '#8a5cc7', descripcion: 'Proyectos, cálculos, curiosidades técnicas y aprendizajes.' },
} as const;

export type TemaId = keyof typeof TEMAS;

export function fecha(d: Date) {
  return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}
