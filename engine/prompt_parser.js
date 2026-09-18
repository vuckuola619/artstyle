/**
 * ArtStyle Studio — Semantic Prompt Parser
 * Maps user free-form prompts to procedural subjects,
 * recommended styles, color accents, and scene titles.
 */

import { SUBJECTS } from './subjects.js';
import { STYLES } from './styles.js';

export function parsePrompt(promptText = '') {
  const p = promptText.toLowerCase().trim();

  // 1. Detect Subject Match
  let selectedSubject = 'komodo'; // default
  let detectedTitle = '';
  let detectedSubtitle = '';

  if (p.includes('komodo') || p.includes('dragon') || p.includes('lizard') || p.includes('reptil') || p.includes('biawak')) {
    selectedSubject = 'komodo';
    detectedTitle = 'Varanus komodoensis';
    detectedSubtitle = 'Nusa Tenggara Timur, Indonesia';
  } else if (p.includes('orangutan') || p.includes('kera') || p.includes('monkey') || p.includes('ape') || p.includes('primate') || p.includes('hutan')) {
    selectedSubject = 'orangutan';
    detectedTitle = 'Pongo pygmaeus';
    detectedSubtitle = 'Tanjung Puting, Kalimantan';
  } else if (p.includes('bromo') || p.includes('volcano') || p.includes('gunung') || p.includes('mountain') || p.includes('caldera') || p.includes('semeru')) {
    selectedSubject = 'bromo';
    detectedTitle = 'Caldera Tengger & Bromo';
    detectedSubtitle = 'Jawa Timur, Indonesia';
  } else if (p.includes('borobudur') || p.includes('candi') || p.includes('temple') || p.includes('stupa') || p.includes('buddha') || p.includes('mandala')) {
    selectedSubject = 'borobudur';
    detectedTitle = 'Candi Borobudur (8th Century)';
    detectedSubtitle = 'Magelang, Jawa Tengah';
  } else if (p.includes('phinisi') || p.includes('ship') || p.includes('boat') || p.includes('kapal') || p.includes('layar') || p.includes('sail') || p.includes('raja ampat') || p.includes('ocean')) {
    selectedSubject = 'phinisi';
    detectedTitle = 'Perahu Layar Phinisi';
    detectedSubtitle = 'Kepulauan Raja Ampat, Papua Barat';
  } else if (p.includes('garuda') || p.includes('pancasila') || p.includes('eagle') || p.includes('burung') || p.includes('elang') || p.includes('lambang')) {
    selectedSubject = 'garuda';
    detectedTitle = 'Garuda Pancasila';
    detectedSubtitle = 'Lambang Negara Republik Indonesia';
  } else if (p.includes('tarsier') || p.includes('tarsius') || p.includes('mata') || p.includes('lucu') || p.includes('cute') || p.includes('sulawesi')) {
    selectedSubject = 'tarsier';
    detectedTitle = 'Tarsius spectrumgurskyae';
    detectedSubtitle = 'Tangkoko, Sulawesi Utara';
  }

  // 2. Detect Style Match (if specified in prompt text)
  let detectedStyle = null;
  if (p.includes('anthropic') || p.includes('claude') || p.includes('zeyan') || p.includes('algorithmic')) {
    detectedStyle = 'anthropic';
  } else if (p.includes('lithograph') || p.includes('etching') || p.includes('engraving') || p.includes('tembaga') || p.includes('19th') || p.includes('vintage')) {
    detectedStyle = 'lithograph';
  } else if (p.includes('cute') || p.includes('tiktok') || p.includes('storybook') || p.includes('gemoy') || p.includes('kartun') || p.includes('lucuu')) {
    detectedStyle = 'storybook';
  } else if (p.includes('ukiyo') || p.includes('japan') || p.includes('woodblock') || p.includes('jepang') || p.includes('sumi')) {
    detectedStyle = 'ukiyo_e';
  } else if (p.includes('blueprint') || p.includes('schematic') || p.includes('cad') || p.includes('cyanotype') || p.includes('teknik')) {
    detectedStyle = 'blueprint';
  } else if (p.includes('linocut') || p.includes('risograph') || p.includes('woodcut') || p.includes('cukil') || p.includes('monochrome')) {
    detectedStyle = 'linocut';
  }

  // 3. Palette Color Heuristics
  let paletteIdx = 0;
  if (p.includes('blue') || p.includes('sky') || p.includes('laut') || p.includes('biru')) paletteIdx = 3; // Sky
  else if (p.includes('clay') || p.includes('merah') || p.includes('red') || p.includes('sunset')) paletteIdx = 2; // Clay
  else if (p.includes('green') || p.includes('olive') || p.includes('hutan') || p.includes('hijau')) paletteIdx = 7; // Olive
  else if (p.includes('coral') || p.includes('pink') || p.includes('rose')) paletteIdx = 5; // Coral
  else if (p.includes('heather') || p.includes('purple') || p.includes('ungu')) paletteIdx = 1; // Heather
  else if (p.includes('oat') || p.includes('sand') || p.includes('cream')) paletteIdx = 4; // Oat

  return {
    subjectId: selectedSubject,
    styleId: detectedStyle,
    paletteIdx,
    title: detectedTitle || SUBJECTS[selectedSubject]?.title || promptText.toUpperCase(),
    subtitle: detectedSubtitle || SUBJECTS[selectedSubject]?.subtitle || 'ArtStyle Generative Studio'
  };
}
