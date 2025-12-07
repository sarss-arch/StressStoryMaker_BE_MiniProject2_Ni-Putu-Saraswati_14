/**
 * Helpers for Stress Story Maker
 * - evaluateStress: map numeric level to category (Low/Moderate/High/Critical)
 * - craftStory: produce a short therapeutic-style story + actionable micro-solution
 *
 * NOTE: This is NOT medical advice. Just creative writing and light wellness tips.
 */

const evaluateStress = (level) => {
  if (level <= 3) return 'Low';
  if (level <= 6) return 'Moderate';
  if (level <= 8) return 'High';
  return 'Critical';
};

const STORY_TEMPLATES = {
  Low: [
    (t) => `Di taman kecil, angin lembut membawa kata "${t}" yang membuat siapapun tersenyum tanpa beban.`,
    (t) => `Matahari pagi menyapa, dan kata "${t}" hanya menjadi bisik kecil di antara gelak tawa.`
  ],
  Moderate: [
    (t) => `Di lorong sibuk, kata "${t}" terasa berat; namun ada satu sudut tenang di mana kamu bisa menarik napas.`,
    (t) => `Seutas tali harapan muncul dari kata "${t}", cukup untuk menuntunmu melewati satu tugas lagi.`
  ],
  High: [
    (t) => `Di awan tebal, kata "${t}" menggelayut kuat — tapi di bawahnya ada tangga kecil yang bisa kamu turuni perlahan.`,
    (t) => `Kata "${t}" seperti gelombang; jika kamu mencari batu tenang di tepinya, gelombang akan enyah.`
  ],
  Critical: [
    (t) => `Kata "${t}" menggema seperti guntur. Ini tanda untuk berhenti dan cari bantuan — kamu tidak harus menanggungnya sendiri.`,
    (t) => `Seperti badai yang dahsyat, kata "${t}" meminta perhatian serius. Langkah kecil: tanyakan pada satu orang tepercaya.`
  ]
};

const SOLUTION_TEMPLATES = {
  Low: [
    () => 'Solusi: Lakukan peregangan 1 menit dan beri diri pujian ringan.',
    () => 'Solusi: Ajak teman untuk bercanda 2 menit — tawa membantu.'
  ],
  Moderate: [
    () => 'Solusi: Coba teknik napas 4-4-4 selama 2 menit; lalu minum segelas air.',
    () => 'Solusi: Bagi tugas jadi bagian 15 menit, kerjakan satu potong, lalu istirahat pendek.'
  ],
  High: [
    () => 'Solusi: Hentikan aktivitas 5 menit; lakukan grounding (sentuh permukaan dingin) dan tarik napas perlahan.',
    () => 'Solusi: Tuliskan 3 hal yang bisa dikendalikan sekarang, lalu pilih satu untuk tindakan kecil.'
  ],
  Critical: [
    () => 'Solusi: Jika memungkinkan, hentikan sekarang dan cari dukungan dari orang terdekat atau profesional.',
    () => 'Solusi: Hubungi layanan dukungan atau orang tepercaya; berbicara adalah langkah pertama.'
  ]
};

const pick = arr => arr[Math.floor(Math.random()*arr.length)];

const craftStory = (level, trigger='', category) => {
  const t = String(trigger || 'suatu hal').replace(/</g,'').replace(/>/g,'');
  const story = pick(STORY_TEMPLATES[category] || STORY_TEMPLATES['Moderate'])(t);
  const solution = pick(SOLUTION_TEMPLATES[category] || SOLUTION_TEMPLATES['Moderate'])();
  // gentle reminder
  const note = category === 'Critical' ? ' (Jika serius, segera cari bantuan profesional.)' : '';
  return { story: story + note, solution };
};

module.exports = { evaluateStress, craftStory };
