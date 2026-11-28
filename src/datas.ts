// Devolve a data de hoje no horário do celular, no formato "2026-11-22".
export function dataDeHoje(): string {
  const agora = new Date();
  const ano = agora.getFullYear();
  // getMonth() conta de 0 a 11 (janeiro = 0), por isso somamos 1.
  // padStart(2, '0') completa com zero à esquerda: "3" vira "03".
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

// Diz se o horário "HH:MM" já passou hoje, comparando com a hora atual do celular.
export function horarioJaPassou(horario: string): boolean {
  // "11:00" vira [11, 0]. map(Number) converte os textos em números.
  const [horas, minutos] = horario.split(':').map(Number);
  const agora = new Date();
  // Compara tudo em minutos desde meia-noite, para ficar simples.
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
  return minutosAgora > horas * 60 + minutos;
}