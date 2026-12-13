import type { Locale } from './guides';

export const codeReviews = [
  {
    checkedAt: '2026-12-13T09:44-03:00',
    note: { 'pt-BR': 'Adicionados STORMFRUIT (10.000 de ouro), SORRYFORDELAY (2× XP por 60 minutos) e UPDATE1 (500 Crystals). O Trello oficial mantém a próxima meta em 225 mil curtidas.', en: 'Added STORMFRUIT for 10,000 Gold, SORRYFORDELAY for 60 minutes of double XP and UPDATE1 for 500 Crystals. The official Trello still lists the next milestone at 225,000 likes.' },
  },
  {
    checkedAt: '2026-11-30T23:15-03:00',
    note: { 'pt-BR': 'Nenhum código novo. O Trello oficial mantém 200KLIKES por 500 Fragmentos e a próxima meta em 225 mil curtidas.', en: 'No new codes. The official Trello still lists 200KLIKES for 500 Fragments and the next milestone at 225,000 likes.' },
  },
  {
    checkedAt: '2026-11-29T03:01-03:00',
    note: { 'pt-BR': 'Adicionado 200KLIKES: 500 Fragments. O próximo código está previsto para 225 mil curtidas.', en: 'Added 200KLIKES for 500 Fragments. The next code is due at 225,000 likes.' },
  },
  {
    checkedAt: '2026-11-27T05:19-03:00',
    note: { 'pt-BR': 'Nenhum código novo no Trello oficial. Na página do jogo, a meta para o próximo código continua em 200 mil curtidas.', en: 'No new codes on the official Trello. The game page still lists 200,000 likes as the target for the next code.' },
  },
  {
    checkedAt: '2026-11-26T08:15-03:00',
    note: { 'pt-BR': 'Nenhum código novo no Trello oficial. Os relatos sobre Release2026, PatchGold e PatchReset continuam divergentes.', en: 'No new codes on the official Trello. Reports still disagree on whether Release2026, PatchGold and PatchReset work.' },
  },
  {
    checkedAt: '2026-11-25T10:18-03:00',
    note: { 'pt-BR': 'Release2026 passou para “Possivelmente expirados”. O Roblox Den relata expiração. O Trello oficial ainda lista 1 hora de XP em dobro.', en: 'Moved Release2026 to “Possibly expired” after an expiry report from Roblox Den. The official Trello still lists one hour of double XP.' },
  },
  {
    checkedAt: '2026-11-25T04:14-03:00',
    note: { 'pt-BR': 'Nenhum código novo confirmado. O Trello oficial continua anunciando o próximo código para 200 mil curtidas.', en: 'No new code confirmed. The official Trello still lists 200,000 likes as the next code milestone.' },
  },
  {
    checkedAt: '2026-11-24T03:49-03:00',
    note: { 'pt-BR': 'Nenhum código novo confirmado. As recompensas e os relatos de expiração seguem sem alteração.', en: 'No new codes confirmed. Rewards and expiry reports are unchanged.' },
  },
  {
    checkedAt: '2026-11-23T09:20-03:00',
    note: { 'pt-BR': 'THX200K, Patch2Reset e PatchReset passaram para a lista de códigos a confirmar após relatos de expiração. PatchGold segue em verificação.', en: 'Moved THX200K, Patch2Reset and PatchReset to the pending list after expiry reports. PatchGold is still under review.' },
  },
  {
    checkedAt: '2026-11-23T03:15-03:00',
    note: { 'pt-BR': 'Nenhum código novo confirmado. O próximo está previsto para quando o jogo atingir 200 mil curtidas.', en: 'No new codes confirmed. The next code is due when the game reaches 200,000 likes.' },
  },
  {
    checkedAt: '2026-11-22T03:31-03:00',
    note: { 'pt-BR': 'Nenhum código novo confirmado. PatchGold continua em verificação após relatos de expiração.', en: 'No new codes confirmed. PatchGold remains under review after expiry reports.' },
  },
  {
    checkedAt: '2026-11-21T08:47-03:00',
    note: { 'pt-BR': 'Adicionado 175KLIKES: 1 token de reset de atributos.', en: 'Added 175KLIKES for 1 Stat Reset Token.' },
  },
];
export const codesReviewedISO = codeReviews[0].checkedAt;
const timeZone = 'America/Sao_Paulo';

export function formatReviewStamp(iso: string, lang: Locale, withTime = false) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, {
    day: '2-digit', month: '2-digit', timeZone,
    ...(withTime && { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
  }).format(new Date(iso));
}

export function formatCodesReview(lang: Locale | 'th', includeDay = true) {
  return new Intl.DateTimeFormat(lang, {
    day: includeDay ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(new Date(codesReviewedISO));
}

export const codes = [
  { code: 'STORMFRUIT', reward: { 'pt-BR': '10.000 de ouro', en: '10,000 Gold', th: 'ทอง 10,000 เหรียญ' }, compactReward: { 'pt-BR': 'Ouro', en: 'Gold', th: 'ทอง' }, source: 'trello' },
  { code: 'SORRYFORDELAY', reward: { 'pt-BR': '2× XP por 60 minutos', en: 'Double XP for 60 minutes', th: 'ค่าประสบการณ์ 2 เท่า นาน 60 นาที' }, compactReward: { 'pt-BR': '2× XP', en: '2× XP', th: 'ค่าประสบการณ์ 2 เท่า' }, source: 'trello' },
  { code: 'UPDATE1', reward: { 'pt-BR': '500 Crystals', en: '500 Crystals', th: '500 คริสตัล' }, compactReward: { 'pt-BR': 'Crystals', en: 'Crystals', th: 'คริสตัล' }, source: 'trello' },
  { code: '200KLIKES', reward: { 'pt-BR': '500 Fragmentos', en: '500 Fragments', th: '500 ชิ้นส่วน' }, source: 'trello' },
  { code: '175KLIKES', reward: { 'pt-BR': '1 token de reset de atributos', en: '1 Stat Reset Token', th: 'โทเคนรีเซ็ตค่าสถานะ 1 ชิ้น' }, source: 'trello' },
] as const;

export const pendingCodes = [
  { code: 'Release2026', reward: { 'pt-BR': '2× XP por 1 hora', en: 'Double XP for 1 hour', th: 'ค่าประสบการณ์ 2 เท่า นาน 1 ชั่วโมง' }, compactReward: { 'pt-BR': '2× XP', en: '2× XP', th: 'ค่าประสบการณ์ 2 เท่า' }, source: 'trello' },
  { code: 'THX200K', reward: { 'pt-BR': '2× XP por 30 minutos', en: 'Double XP for 30 minutes', th: 'ค่าประสบการณ์ 2 เท่า นาน 30 นาที' }, source: 'trello' },
  { code: 'Patch2Reset', reward: { 'pt-BR': '1 token de reset de atributos', en: '1 Stat Reset Token', th: 'โทเคนรีเซ็ตค่าสถานะ 1 ชิ้น' }, source: 'trello' },
  { code: 'PatchReset', reward: { 'pt-BR': '1 token de reset de atributos', en: '1 Stat Reset Token', th: 'โทเคนรีเซ็ตค่าสถานะ 1 ชิ้น' }, compactReward: { 'pt-BR': 'Reset', en: 'Stat reset', th: 'รีเซ็ตค่าสถานะ' }, note: { 'pt-BR': 'No Trello oficial, a grafia é PatchRtese.', en: 'The official Trello spells this PatchRtese.', th: 'ใน Trello ทางการสะกดว่า PatchRtese' }, source: 'reported' },
  { code: 'PatchGold', reward: { 'pt-BR': '20.000 de ouro', en: '20,000 Gold', th: 'ทอง 20,000 เหรียญ' }, compactReward: { 'pt-BR': 'Ouro', en: 'Gold', th: 'ทอง' }, source: 'trello' },
] as const;

export const confirmedExpiredCodes: string[] = [];
export const historicalExpiryReports = ['BugFix4', 'BugFix3', 'BugFix2', 'BugFix1', 'Release'];
