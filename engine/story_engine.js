/**
 * ArtStyle Studio — Social Media Story & Script Engine
 * Automatically composes high-retention multi-scene video storylines
 * (Hook -> Origin/Context -> Climax/Unique Fact -> CTA Outro)
 * optimized for TikTok, Instagram Reels, and YouTube Shorts.
 */

export const STORY_TEMPLATES = {
  komodo: {
    id: 'komodo',
    title: 'Naga Purba Terakhir di Bumi',
    subjectId: 'komodo',
    defaultStyle: 'anthropic',
    hashtags: '#Komodo #FaunaIndonesia #Nusantara #Edukasi #ReelsID',
    scenes: [
      {
        type: 'hook',
        camera: { zoomStart: 1.25, zoomEnd: 1.0, panY: 20 },
        text: 'Tahukah kalian naga purba masih hidup di Indonesia?!',
        subtitle: 'Varanus komodoensis • Pulau Komodo, NTT',
        durationRatio: 0.22
      },
      {
        type: 'lore',
        camera: { zoomStart: 1.0, zoomEnd: 1.1, panX: -15 },
        text: 'Lidah kuning bercabangnya mampu mencium mangsa hingga jarak 9 kilometer!',
        subtitle: 'Organ Jacobson • Sensor Penciuman Super',
        durationRatio: 0.28
      },
      {
        type: 'climax',
        camera: { zoomStart: 1.15, zoomEnd: 1.35, panY: -25 },
        text: 'Sekali gigit, kelenjar racun khususnya membuat mangsa tak berdaya.',
        subtitle: 'Predator Puncak Endemik Kepulauan Sunda Kecil',
        durationRatio: 0.28
      },
      {
        type: 'cta',
        camera: { zoomStart: 1.1, zoomEnd: 1.0, panY: 0 },
        text: 'Hewan langka apa lagi yang harus kita bahas? Komen di bawah & follow!',
        subtitle: 'ArtStyle Studio // Konten Kreator Nusantara',
        durationRatio: 0.22
      }
    ]
  },

  orangutan: {
    id: 'orangutan',
    title: 'Keluarga Cerdas Hutan Hujan Kalimantan',
    subjectId: 'orangutan',
    defaultStyle: 'storybook',
    hashtags: '#Orangutan #SatwaLangka #Kalimantan #HutanIndonesia #CuteAnimals',
    scenes: [
      {
        type: 'hook',
        camera: { zoomStart: 1.3, zoomEnd: 1.0, panY: -10 },
        text: 'Manusia dan primata ini berbagi 97% DNA yang sama!',
        subtitle: 'Pongo pygmaeus • Tanjung Puting, Kalimantan',
        durationRatio: 0.22
      },
      {
        type: 'lore',
        camera: { zoomStart: 1.0, zoomEnd: 1.12, panY: 15 },
        text: 'Induk orangutan mengasuh bayinya dengan penuh cinta hingga usia 8 tahun.',
        subtitle: 'Keluarga Primata Paling Berdedikasi di Dunia',
        durationRatio: 0.28
      },
      {
        type: 'climax',
        camera: { zoomStart: 1.1, zoomEnd: 1.25, panY: -15 },
        text: 'Setiap senja, mereka merajut sarang dedaunan baru di atas pucuk pohon ulin.',
        subtitle: 'Arsitek Cerdas Kanopi Hutan Hujan Tropis',
        durationRatio: 0.28
      },
      {
        type: 'cta',
        camera: { zoomStart: 1.1, zoomEnd: 1.0, panY: 0 },
        text: 'Jaga rumah mereka, jaga paru-paru dunia. Share video ini!',
        subtitle: 'ArtStyle Studio // Peduli Satwa Endemik',
        durationRatio: 0.22
      }
    ]
  },

  bromo: {
    id: 'bromo',
    title: 'Misteri 32 Alur Kaldera Bromo',
    subjectId: 'bromo',
    defaultStyle: 'lithograph',
    hashtags: '#Bromo #JawaTimur #ExploreIndonesia #Geologi #WisataNusantara',
    scenes: [
      {
        type: 'hook',
        camera: { zoomStart: 1.25, zoomEnd: 1.0, panY: -20 },
        text: 'Gunung berapi aktif di tengah lautan pasir raksasa yang magis!',
        subtitle: 'Kaldera Tengger • Jawa Timur, Indonesia',
        durationRatio: 0.22
      },
      {
        type: 'lore',
        camera: { zoomStart: 1.0, zoomEnd: 1.15, panX: -20 },
        text: 'Perhatikan Gunung Batok di sampingnya: memiliki 32 alur erosi radial sempurna.',
        subtitle: 'Geologi Purba Etsa Alam Franz Junghuhn',
        durationRatio: 0.28
      },
      {
        type: 'climax',
        camera: { zoomStart: 1.1, zoomEnd: 1.3, panX: 25 },
        text: 'Dari kawah Bromo yang mengepul, warga Tengger melarung sesaji Kasada.',
        subtitle: 'Tradisi Suci & Keabadian Bromo',
        durationRatio: 0.28
      },
      {
        type: 'cta',
        camera: { zoomStart: 1.1, zoomEnd: 1.0, panY: 0 },
        text: 'Pernah menginjakkan kaki di lautan pasir ini? Ceritakan di kolom komentar!',
        subtitle: 'ArtStyle Studio // Warisan Geologi Nusantara',
        durationRatio: 0.22
      }
    ]
  },

  borobudur: {
    id: 'borobudur',
    title: 'Rahasia Konstruksi Candi Borobudur',
    subjectId: 'borobudur',
    defaultStyle: 'blueprint',
    hashtags: '#Borobudur #SejarahIndonesia #Candi #Arsitektur #UNESCO',
    scenes: [
      {
        type: 'hook',
        camera: { zoomStart: 1.25, zoomEnd: 1.0, panY: -15 },
        text: 'Candi Buddha terbesar di bumi dibangun tanpa setetes pun semen!',
        subtitle: 'Candi Borobudur • Abad ke-8 Dinasti Sailendra',
        durationRatio: 0.22
      },
      {
        type: 'lore',
        camera: { zoomStart: 1.0, zoomEnd: 1.12, panY: 20 },
        text: 'Lebih dari 2 juta balok batu andesit saling mengunci seperti puzzle raksasa.',
        subtitle: 'Sistem Interlocking Stone Arsitektur Klasik',
        durationRatio: 0.28
      },
      {
        type: 'climax',
        camera: { zoomStart: 1.1, zoomEnd: 1.3, panY: -10 },
        text: 'Di dalam stupa berongga belah ketupat, Dhyani Buddha duduk dalam damai.',
        subtitle: 'Tingkatan Kosmologi Arupadhatu & Nirwana',
        durationRatio: 0.28
      },
      {
        type: 'cta',
        camera: { zoomStart: 1.1, zoomEnd: 1.0, panY: 0 },
        text: 'Bangga dengan mahakarya nenek moyang kita? Like & simpan video ini!',
        subtitle: 'ArtStyle Studio // Mahakarya Nusantara',
        durationRatio: 0.22
      }
    ]
  },

  phinisi: {
    id: 'phinisi',
    title: 'Legenda 7 Layar Pelaut Bugis',
    subjectId: 'phinisi',
    defaultStyle: 'ukiyo_e',
    hashtags: '#Phinisi #RajaAmpat #PelautIndonesia #Maritim #KapalLayar',
    scenes: [
      {
        type: 'hook',
        camera: { zoomStart: 1.25, zoomEnd: 1.0, panY: 10 },
        text: 'Perahu kayu penakluk samudra tanpa paku besi sejak abad ke-14!',
        subtitle: 'Perahu Layar Phinisi • Warisan Budaya Takbenda UNESCO',
        durationRatio: 0.22
      },
      {
        type: 'lore',
        camera: { zoomStart: 1.0, zoomEnd: 1.15, panX: 20 },
        text: 'Dibangun para panrita lopi hanya mengandalkan mantra dan pasak kayu ulin.',
        subtitle: 'Kearifan Maritim Suku Bugis-Makassar',
        durationRatio: 0.28
      },
      {
        type: 'climax',
        camera: { zoomStart: 1.1, zoomEnd: 1.3, panX: -20 },
        text: 'Tujuh helai layarnya melambangkan keberanian mengarungi tujuh samudra dunia.',
        subtitle: 'Berlayar di Labirin Karst Raja Ampat',
        durationRatio: 0.28
      },
      {
        type: 'cta',
        camera: { zoomStart: 1.1, zoomEnd: 1.0, panY: 0 },
        text: 'Nenek moyangku seorang pelaut! Tag temanmu yang ingin berlayar ke sini!',
        subtitle: 'ArtStyle Studio // Kejayaan Bahari Nusantara',
        durationRatio: 0.22
      }
    ]
  },

  garuda: {
    id: 'garuda',
    title: 'Makna Rahasia Garuda Pancasila',
    subjectId: 'garuda',
    defaultStyle: 'linocut',
    hashtags: '#GarudaPancasila #Indonesia #BhinnekaTunggalIka #HariKemerdekaan',
    scenes: [
      {
        type: 'hook',
        camera: { zoomStart: 1.25, zoomEnd: 1.0, panY: -10 },
        text: 'Kenapa jumlah bulu Garuda Pancasila dibuat begitu presisi?',
        subtitle: 'Lambang Kedaulatan Negara Republik Indonesia',
        durationRatio: 0.22
      },
      {
        type: 'lore',
        camera: { zoomStart: 1.0, zoomEnd: 1.15, panY: 10 },
        text: '17 helai di sayap, 8 di ekor, 19 di pangkal, dan 45 di leher!',
        subtitle: 'Kode Heraldik Proklamasi Kemerdekaan',
        durationRatio: 0.28
      },
      {
        type: 'climax',
        camera: { zoomStart: 1.1, zoomEnd: 1.3, panY: 15 },
        text: 'Menorehkan hari sakral proklamasi bangsa: 17 Agustus 1945.',
        subtitle: 'Mencengkeram Erat Pita Bhinneka Tunggal Ika',
        durationRatio: 0.28
      },
      {
        type: 'cta',
        camera: { zoomStart: 1.1, zoomEnd: 1.0, panY: 0 },
        text: 'Berbeda-beda tetapi tetap satu jua! Share untuk menumbuhkan cinta tanah air!',
        subtitle: 'ArtStyle Studio // Jiwa Patriotik Indonesia',
        durationRatio: 0.22
      }
    ]
  }
};

/**
 * Builds a timed multi-scene sequence based on total duration (15s, 30s, 60s)
 */
export function buildStorySequence(templateKey = 'komodo', totalDurationSec = 30) {
  const tpl = STORY_TEMPLATES[templateKey] || STORY_TEMPLATES.komodo;
  const totalMs = totalDurationSec * 1000;

  let elapsedMs = 0;
  const timedScenes = tpl.scenes.map((sc, idx) => {
    const durMs = Math.round(totalMs * sc.durationRatio);
    const startMs = elapsedMs;
    const endMs = startMs + durMs;
    elapsedMs = endMs;

    return {
      ...sc,
      sceneIndex: idx + 1,
      totalScenes: tpl.scenes.length,
      startMs,
      endMs,
      durationMs: durMs
    };
  });

  return {
    templateId: tpl.id,
    title: tpl.title,
    subjectId: tpl.subjectId,
    defaultStyle: tpl.defaultStyle,
    totalDurationSec,
    totalDurationMs: totalMs,
    hashtags: tpl.hashtags,
    scenes: timedScenes
  };
}

/**
 * Generates dynamic 4-scene narrative from custom free-form prompt
 */
export function generateCustomStoryFromPrompt(promptText, totalDurationSec = 30) {
  const p = promptText.trim();
  const totalMs = totalDurationSec * 1000;

  // Split into 4 narrative beats
  const beats = [
    {
      type: 'hook',
      camera: { zoomStart: 1.25, zoomEnd: 1.0, panY: -10 },
      text: `Pernahkah kamu membayangkan: ${p}?`,
      subtitle: 'ArtStyle Story Engine // Opening Hook',
      durationRatio: 0.22
    },
    {
      type: 'lore',
      camera: { zoomStart: 1.0, zoomEnd: 1.15, panX: -15 },
      text: `Inilah rahasia dan keindahan unik yang jarang diketahui orang.`,
      subtitle: 'Eksplorasi Detail Visual & Lore',
      durationRatio: 0.28
    },
    {
      type: 'climax',
      camera: { zoomStart: 1.1, zoomEnd: 1.3, panY: 15 },
      text: `Sebuah harmoni karya seni prosedural yang hidup di setiap goresannya.`,
      subtitle: 'Simfoni Garis & Bentuk Alami',
      durationRatio: 0.28
    },
    {
      type: 'cta',
      camera: { zoomStart: 1.1, zoomEnd: 1.0, panY: 0 },
      text: `Bagaimana menurutmu? Komen ide berikutnya dan ikuti untuk konten baru!`,
      subtitle: 'ArtStyle Studio // Generated Content',
      durationRatio: 0.22
    }
  ];

  let elapsedMs = 0;
  const timedScenes = beats.map((sc, idx) => {
    const durMs = Math.round(totalMs * sc.durationRatio);
    const startMs = elapsedMs;
    const endMs = startMs + durMs;
    elapsedMs = endMs;

    return {
      ...sc,
      sceneIndex: idx + 1,
      totalScenes: beats.length,
      startMs,
      endMs,
      durationMs: durMs
    };
  });

  return {
    templateId: 'custom',
    title: p,
    subjectId: 'custom',
    totalDurationSec,
    totalDurationMs: totalMs,
    hashtags: '#ArtStyle #ProceduralArt #AIAnimation #ViralVideo #Nusantara',
    scenes: timedScenes
  };
}
