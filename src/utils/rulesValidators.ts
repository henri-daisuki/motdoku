type ValidatorFn = (word: string) => boolean;

const wordsMetadata = new Map<string, { categorie?: string; genre?: string }>();

const getVowelCount = (word: string) => (word.match(/[aeiouy]/gi) || []).length;
const getConsonantCount = (word: string) => (word.match(/[bcdfghjklmnpqrstvwxz]/gi) || []).length;

export const RULE_VALIDATORS: Record<string, ValidatorFn> = {
  // --- STARTS WITH ---
  starts_with_a: (word: string) => /^a/i.test(word),
  starts_with_b: (word: string) => /^b/i.test(word),
  starts_with_c: (word: string) => /^c/i.test(word),
  starts_with_d: (word: string) => /^d/i.test(word),
  starts_with_e: (word: string) => /^[eéèêë]/i.test(word),
  starts_with_f: (word: string) => /^f/i.test(word),
  starts_with_g: (word: string) => /^g/i.test(word),
  starts_with_h: (word: string) => /^h/i.test(word),
  starts_with_i: (word: string) => /^i/i.test(word),
  starts_with_j: (word: string) => /^j/i.test(word),
  starts_with_k: (word: string) => /^k/i.test(word),
  starts_with_l: (word: string) => /^l/i.test(word),
  starts_with_m: (word: string) => /^m/i.test(word),
  starts_with_n: (word: string) => /^n/i.test(word),
  starts_with_o: (word: string) => /^o/i.test(word),
  starts_with_p: (word: string) => /^p/i.test(word),
  starts_with_q: (word: string) => /^q/i.test(word),
  starts_with_r: (word: string) => /^r/i.test(word),
  starts_with_s: (word: string) => /^s/i.test(word),
  starts_with_t: (word: string) => /^t/i.test(word),
  starts_with_u: (word: string) => /^u/i.test(word),
  starts_with_v: (word: string) => /^v/i.test(word),
  starts_with_w: (word: string) => /^w/i.test(word),
  starts_with_x: (word: string) => /^x/i.test(word),
  starts_with_y: (word: string) => /^y/i.test(word),
  starts_with_z: (word: string) => /^z/i.test(word),

  // --- ENDS WITH ---
  ends_with_a: (word: string) => /a$/i.test(word),
  ends_with_b: (word: string) => /b$/i.test(word),
  ends_with_c: (word: string) => /c$/i.test(word),
  ends_with_d: (word: string) => /d$/i.test(word),
  ends_with_e: (word: string) => /[eéèêë]$/i.test(word),
  ends_with_f: (word: string) => /f$/i.test(word),
  ends_with_g: (word: string) => /g$/i.test(word),
  ends_with_h: (word: string) => /h$/i.test(word),
  ends_with_i: (word: string) => /i$/i.test(word),
  ends_with_j: (word: string) => /j$/i.test(word),
  ends_with_k: (word: string) => /k$/i.test(word),
  ends_with_l: (word: string) => /l$/i.test(word),
  ends_with_m: (word: string) => /m$/i.test(word),
  ends_with_n: (word: string) => /n$/i.test(word),
  ends_with_o: (word: string) => /o$/i.test(word),
  ends_with_p: (word: string) => /p$/i.test(word),
  ends_with_q: (word: string) => /q$/i.test(word),
  ends_with_r: (word: string) => /r$/i.test(word),
  ends_with_s: (word: string) => /s$/i.test(word),
  ends_with_t: (word: string) => /t$/i.test(word),
  ends_with_u: (word: string) => /u$/i.test(word),
  ends_with_v: (word: string) => /v$/i.test(word),
  ends_with_w: (word: string) => /w$/i.test(word),
  ends_with_x: (word: string) => /x$/i.test(word),
  ends_with_y: (word: string) => /y$/i.test(word),
  ends_with_z: (word: string) => /z$/i.test(word),

  // --- RÈGLES : CONTIENT LA LETTRE X ---
  contains_a: (word: string) => /a/i.test(word),
  contains_b: (word: string) => /b/i.test(word),
  contains_c: (word: string) => /c/i.test(word),
  contains_d: (word: string) => /d/i.test(word),
  contains_e: (word: string) => /[eéèêë]/i.test(word),
  contains_f: (word: string) => /f/i.test(word),
  contains_g: (word: string) => /g/i.test(word),
  contains_h: (word: string) => /h/i.test(word),
  contains_i: (word: string) => /i/i.test(word),
  contains_j: (word: string) => /j/i.test(word),
  contains_k: (word: string) => /k/i.test(word),
  contains_l: (word: string) => /l/i.test(word),
  contains_m: (word: string) => /m/i.test(word),
  contains_n: (word: string) => /n/i.test(word),
  contains_o: (word: string) => /o/i.test(word),
  contains_p: (word: string) => /p/i.test(word),
  contains_q: (word: string) => /q/i.test(word),
  contains_r: (word: string) => /r/i.test(word),
  contains_s: (word: string) => /s/i.test(word),
  contains_t: (word: string) => /t/i.test(word),
  contains_u: (word: string) => /u/i.test(word),
  contains_v: (word: string) => /v/i.test(word),
  contains_w: (word: string) => /w/i.test(word),
  contains_x: (word: string) => /x/i.test(word),
  contains_y: (word: string) => /y/i.test(word),
  contains_z: (word: string) => /z/i.test(word),

  // --- RÈGLES : CONTIENT LA DOUBLE LETTRE XX ---
  contains_double_b: (word: string) => /bb/i.test(word),
  contains_double_c: (word: string) => /cc/i.test(word),
  contains_double_d: (word: string) => /dd/i.test(word),
  contains_double_e: (word: string) => /ee/i.test(word),
  contains_double_f: (word: string) => /ff/i.test(word),
  contains_double_g: (word: string) => /gg/i.test(word),
  contains_double_l: (word: string) => /ll/i.test(word),
  contains_double_m: (word: string) => /mm/i.test(word),
  contains_double_n: (word: string) => /nn/i.test(word),
  contains_double_p: (word: string) => /pp/i.test(word),
  contains_double_r: (word: string) => /rr/i.test(word),
  contains_double_s: (word: string) => /ss/i.test(word),
  contains_double_t: (word: string) => /tt/i.test(word),
  contains_double_v: (word: string) => /vv/i.test(word),
  contains_double_z: (word: string) => /zz/i.test(word),
  contains_any_double: (word: string) => /(.)\1/i.test(word),

  // --- RÈGLES : LONGUEUR EXACTE ---
  length_3: (word: string) => word.length === 3,
  length_4: (word: string) => word.length === 4,
  length_5: (word: string) => word.length === 5,
  length_6: (word: string) => word.length === 6,
  length_7: (word: string) => word.length === 7,
  length_8: (word: string) => word.length === 8,
  length_9: (word: string) => word.length === 9,
  length_10: (word: string) => word.length === 10,

  // --- RÈGLES : LONGUEUR MINIMALE ---
  length_min_4: (word: string) => word.length >= 4,
  length_min_5: (word: string) => word.length >= 5,
  length_min_6: (word: string) => word.length >= 6,
  length_min_7: (word: string) => word.length >= 7,
  length_min_8: (word: string) => word.length >= 8,

  // --- RÈGLES : LONGUEUR MAXIMALE ---
  length_max_5: (word: string) => word.length <= 5,
  length_max_6: (word: string) => word.length <= 6,
  length_max_7: (word: string) => word.length <= 7,

  // --- RÈGLES : VOYELLES ET CONSONNES ---
  vowels_min_3: (word: string) => getVowelCount(word) >= 3,
  vowels_min_4: (word: string) => getVowelCount(word) >= 4,
  vowels_min_5: (word: string) => getVowelCount(word) >= 5,

  consonants_min_3: (word: string) => getConsonantCount(word) >= 3,
  consonants_min_4: (word: string) => getConsonantCount(word) >= 4,
  consonants_min_5: (word: string) => getConsonantCount(word) >= 5,

  more_vowels_than_consonants: (word: string) => getVowelCount(word) > getConsonantCount(word),
  more_consonants_than_vowels: (word: string) => getConsonantCount(word) > getVowelCount(word),
  equal_vowels_consonants: (word: string) => getVowelCount(word) === getConsonantCount(word),
};

export function validateRule(ruleId: string, word: string) {
  const validator = RULE_VALIDATORS[ruleId];
  
  if (!validator) {
    return false;
  }
  
  return validator(word);
}
