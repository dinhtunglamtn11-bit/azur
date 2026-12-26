// Đọc to bằng giọng có sẵn trên máy. Không có giọng đúng ngôn ngữ thì báo, không đọc bằng giọng khác.

import { get } from './caidat.js';

const CODES = { zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', en: 'en-US', fr: 'fr-FR' };
const NAMES = { zh: 'tiếng Trung', ja: 'tiếng Nhật', ko: 'tiếng Hàn', en: 'tiếng Anh', fr: 'tiếng Pháp' };
const synth = globalThis.speechSynthesis;

function voices() {
  return new Promise((done) => {
    if (!synth) return done([]);
    const now = synth.getVoices();
    if (now.length) return done(now);
    const finish = () => done(synth.getVoices());
    synth.addEventListener('voiceschanged', finish, { once: true });
    setTimeout(finish, 1500);
  });
}

export async function voiceFor(lang) {
  const tag = (v) => v.lang.replace('_', '-').toLowerCase();
  const list = (await voices()).filter((v) => tag(v).startsWith(lang) && !(lang === 'zh' && /hk|yue/.test(tag(v))));
  return list.find((v) => tag(v) === CODES[lang].toLowerCase() && v.localService) || list[0] || null;
}

export const noVoice = (lang) => `Máy này chưa có giọng đọc ${NAMES[lang]}. Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói. Android: cài "Dịch vụ giọng nói của Google". iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói.`;

// Đọc một từ: chỉ đọc chữ, bỏ ghi chú trong ngoặc và dấu gạch, chấm, phẩy.
// Giữ dấu nằm giữa chữ (l'eau, grand-père).
export const chiChu = (text) => text
  .replace(/[(（[【][^()（）[\]【】]*[)）\]】]/g, ' ')
  .replace(/(?<!\p{L})['’-]|['’-](?!\p{L})/gu, ' ')
  .replace(/[^\p{L}\p{M}\p{N}'’\-\s]+/gu, ' ')
  .replace(/\s+/g, ' ')
  .trim() || text;

export async function speak(text, lang, rate = 1, onState = () => {}) {
  const voice = await voiceFor(lang);
  if (!voice) { onState('none'); return false; }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = rate;
  u.volume = Number(get('todoc')) / 100;
  u.onstart = () => onState('start');
  u.onend = u.onerror = () => onState('end');
  synth.speak(u);
  return true;
}

export const hush = () => synth?.cancel();
