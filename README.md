# Thermal Salt Trick

Área de membros premium para o protocolo "Thermal Salt Trick" — compressa térmica + rotina de
movimentos para as costas. 100% em português do Brasil, construído em React + TypeScript + Tailwind CSS.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `src/services/storageService.ts` — toda a persistência (localStorage no MVP). Único arquivo que
  precisa mudar ao migrar para Supabase ou outro backend.
- `src/types.ts` — tipos compartilhados (perfil, sessão, progresso do desafio).
- `src/data/challengeData.ts` — conteúdo dos 7 dias do desafio.
- `src/components/` — componentes reutilizáveis (checklist, card de progresso, seletor de dor
  corporal, player de vídeo, etc).
- `src/pages/` — telas (login, onboarding, início, receita, movimentos, desafio, bônus, suporte,
  perfil).

## Vídeos das rotinas

Os placeholders `MOVEMENT_VIDEO_5_MIN_URL` e `MOVEMENT_VIDEO_15_MIN_URL` estão em
`src/pages/MovementsPage.tsx`. Substitua pelas URLs reais dos vídeos (mp4 hospedado ou outro
player compatível) quando estiverem prontos. Enquanto vazios, o app mostra automaticamente um
estado "Vídeo sendo preparado." sem exibir erro técnico.

## Sessão

- A sessão fica salva em `localStorage` (`thermalSaltSession`) e expira automaticamente após
  7 dias consecutivos sem acesso (`checkSession()` em `storageService.ts`).
- Cada e-mail (normalizado para minúsculas) tem seu próprio perfil e progresso, guardados em
  `thermalSaltUsers`, então dois usuários no mesmo dispositivo nunca se misturam.
- "Sair da conta" limpa apenas a sessão — perfil e progresso continuam salvos para o próximo
  login com o mesmo e-mail.

## Migrando para Supabase (futuro)

Toda leitura/escrita passa pelas funções de `storageService.ts` (`getUserProfile`,
`saveUserProfile`, `getChallengeProgress`, `saveChallengeProgress`, `checkSession`, etc). Para
trocar a persistência, basta reimplementar essas funções para chamar a API do Supabase — nenhum
componente de UI precisa ser alterado.
