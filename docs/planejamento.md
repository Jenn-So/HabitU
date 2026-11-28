# HabitU – Planejamento do MVP

## Objetivo
Ajudar estudantes universitários a criar hábitos acadêmicos e de bem-estar e acompanhar sua constância.

## Requisitos funcionais
- RF01: criar um hábito (nome)
- RF02: listar os hábitos
- RF03: excluir um hábito
- RF04: marcar/desmarcar um hábito como feito no dia
- RF05: ver o progresso do mês em um calendário simples
- RF06: definir um horário limite opcional para o hábito; se o horário passar e o hábito não estiver feito no dia, o card fica em destaque vermelho dentro do app (aviso visual)

RF01 a RF05 compõem o MVP. O RF06 foi acrescentado depois, por sugestão do grupo, e não altera a tela de progresso.

## Requisitos não funcionais
- Funciona offline; dados salvos no próprio celular (sem servidor)
- Interface simples, com poucas telas

## Fora do MVP (só se sobrar tempo)
Notificações reais com o app fechado, editar hábito, estatísticas, login, temas.

## Modelo de dados
- Hábito: { id, nome, criadoEm, horario? }
  - horario é opcional, no formato "HH:MM" (ex.: "12:00")
- Conclusões: um registro por dia com os ids dos hábitos feitos
  Ex.: { "2026-11-15": ["1", "3"] }
- Salvos com AsyncStorage nas chaves "habitos" e "conclusoes"

## Telas
1. Hoje (aba): lista de hábitos, marcar como feito, excluir, botão "Novo hábito". O card muda de cor: cinza (pendente), verde (feito) e vermelho (atrasado).
2. Progresso (aba): calendário do mês
3. Novo hábito (tela modal): formulário com nome e horário limite (opcional)

## Decisões técnicas
React Native + Expo (Expo Go), Expo Router, TypeScript, AsyncStorage.
O aviso de atraso (RF06) é visual: a tela compara a hora do celular com o horário do hábito e se atualiza a cada minuto. Notificações reais exigiriam a biblioteca expo-notifications e ficam como melhoria futura.