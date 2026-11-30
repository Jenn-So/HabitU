# HabitU

Aplicativo mobile de hábitos para estudantes universitários, desenvolvido como Projeto Integrador do curso de Análise e Desenvolvimento de Sistemas (EAD). O objetivo é ajudar estudantes a criar hábitos acadêmicos e de bem-estar e a acompanhar sua constância ao longo do mês.

**Vídeo de demonstração:** https://www.youtube.com/watch?v=wohX-DzziDA

## Funcionalidades

- **RF01:** criar um hábito, com horário limite opcional
- **RF02:** listar os hábitos salvos
- **RF03:** excluir um hábito, com confirmação
- **RF04:** marcar e desmarcar um hábito como feito no dia
- **RF05:** calendário de progresso do mês, colorido conforme os hábitos feitos
- **RF06:** aviso visual de atraso: se o horário limite passar e o hábito não estiver feito, o card fica vermelho (feito = verde, pendente = cinza)

Os dados ficam salvos no próprio celular, e o app funciona offline, sem servidor.

## Tecnologias

- React Native com Expo (SDK 58)
- TypeScript
- Expo Router (navegação por abas e modal)
- AsyncStorage (armazenamento local)
- Ionicons (`@expo/vector-icons`)

## Como rodar o projeto

### O que instalar (só na primeira vez)

1. **Node.js** (versão LTS): https://nodejs.org
2. **Git**: https://git-scm.com
3. **Expo Go** no celular (Play Store ou App Store)

O Expo não precisa ser instalado à parte: ele vem junto com o projeto no `npm install`.

### Passo a passo

```bash
git clone https://github.com/Jenn-So/HabitU.git
cd HabitU
npm install
npx expo start
```

Escaneie o QR code que aparece no terminal:

- **Android:** abra o Expo Go e toque em *Scan QR code*.
- **iPhone:** aponte a câmera normal do celular para o QR code.

O celular e o computador precisam estar na **mesma rede Wi-Fi**. Se não abrir, pare o Expo com `Ctrl + C` e rode `npx expo start --tunnel`.

Os hábitos ficam guardados só no celular de cada pessoa, então o app começa vazio.

## Estrutura do projeto

```
src/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx     # abas Hoje e Progresso
│   │   ├── index.tsx       # tela Hoje
│   │   └── progresso.tsx   # calendário do mês
│   ├── _layout.tsx         # navegação principal
│   └── novo-habito.tsx     # tela modal para criar hábito
├── armazenamento.ts        # ler e salvar no AsyncStorage
├── datas.ts                # data de hoje e horário vencido
└── tipos.ts                # tipos Habito e Conclusoes
docs/
└── planejamento.md         # requisitos, modelo de dados e decisões
```

## Como os dados são guardados

- `habitos`: lista de hábitos `{ id, nome, criadoEm, horario? }`
- `conclusoes`: um registro por dia com os ids dos hábitos feitos, por exemplo `{ "2026-11-15": ["1", "3"] }`

Como cada dia tem a sua própria lista, no dia seguinte os hábitos voltam como "não feitos" sem nenhum processo extra.

## Limitações e melhorias futuras

- O aviso de atraso é visual, dentro do app. Notificações reais com o app fechado exigiriam a biblioteca `expo-notifications`.
- Não há edição de hábito, login nem estatísticas.
- O app roda pelo Expo Go. Ainda não há versão instalável (APK).
- No calendário, a cor de cada dia considera o número atual de hábitos.