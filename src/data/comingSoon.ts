import { type Product } from "./products";

/**
 * Products that are not on sale yet. Whoever searches for one of them reads that it will be listed
 * soon. They are sorted by the line on top of that message. The first name is the one shown, inside a sentence. The others are what people also type: the
 * Hindi or local name and other spellings. Small typing mistakes are forgiven, see findWords below.
 *
 * TODO: take out what dearpahad does not plan to sell. A product that goes on sale can stay here, the
 * search shows products on sale first.
 */
const comingSoon: Record<string, string[][]> = {
  "A jar full of Pahad": [
    ["honey", "hunny", "shahad", "shehad", "madhu"],
    ["shilajit", "shilajeet", "salajeet"],
    ["jams and preserves", "murabba", "marmalade", "plum jam", "apple jam"],
    ["chutneys", "chatni", "plum chutney", "bhang chutney"],
    ["pickles", "achar", "achaar", "lingda", "mango pickle", "garlic pickle"],
  ],
  "A bottle full of Pahad": [
    ["sea buckthorn", "seabuckthorn", "leh berry", "chharma"],
    ["buransh juice", "burans", "rhododendron squash", "buransh sharbat"],
    ["malta juice", "orange squash", "malta squash"],
    ["bael juice", "bel sharbat"],
    ["apple juice", "apple cider vinegar", "seb"],
    ["mustard oil", "sarson"],
    ["walnut oil", "akhrot oil", "akhrot tel"],
    ["almond oil", "badam oil", "badam tel", "badam rogan"],
    ["coconut oil", "nariyal"],
    ["essential oils", "lavender oil", "rosemary oil", "lemongrass oil"],
  ],
  "A pinch of Pahad": [
    ["saffron", "kesar", "zafran"],
    [
      "pahadi salt (pisyu loon)",
      "salt",
      "pisyu loon",
      "pisyun loon",
      "namak",
      "himalayan pink salt",
    ],
    ["haldi (turmeric)", "haldi", "lakadong"],
    ["red chilli powder", "lal mirch", "mirchi", "kashmiri chilli"],
    ["coriander powder", "dhaniya"],
    ["cumin", "jeera", "kala jeera"],
    ["black pepper", "kali mirch"],
    ["cardamom", "elaichi", "badi elaichi"],
    ["cinnamon", "dalchini"],
    ["cloves", "laung"],
    ["bay leaves", "tej patta"],
    ["hing (asafoetida)", "hing", "heeng"],
    ["jakhya", "jakhiya", "wild mustard"],
    ["jambu", "faran", "pharan"],
    ["timur", "timru", "timbur"],
    ["ginger", "adrak", "sonth", "saunth"],
    ["garlic", "lahsun"],
    ["fenugreek", "methi"],
    ["pahadi spices", "masala", "garam masala", "masale"],
    ["herbs", "jadi buti", "oregano", "thyme", "rosemary"],
  ],
  "A cup full of Pahad": [
    ["tea", "chai", "chay", "green tea", "herbal tea", "chamomile", "kahwa"],
    ["tulsi", "holy basil"],
    ["coffee", "kaapi"],
  ],
  "A basket full of Pahad": [
    ["mushrooms", "gucchi", "guchhi", "morel", "shiitake", "lions mane"],
    ["fresh fruits", "apples", "kafal", "plums", "peaches", "pears"],
  ],
  "A box full of Pahad": [
    ["bal mithai", "singori", "arsa", "rotana", "sweets", "mithai"],
    ["gift boxes", "hampers", "gifting"],
  ],
  "A little piece of Pahad": [
    ["dhoop and incense", "agarbatti", "havan samagri"],
    ["cheese and butter", "cheese", "paneer", "kalari", "butter", "makhan"],
    ["handmade soap", "sabun", "shampoo", "face pack"],
    ["woollens", "shawl", "pahadi topi", "pashmina"],
  ],
  "A pouch full of Pahad": [
    ["almonds", "badam", "mamra"],
    ["dried apricots", "khubani", "khumani", "chuli"],
    ["raisins", "kishmish", "munakka"],
    ["cashews", "kaju"],
    ["pistachios", "pista"],
    ["dried figs", "anjeer"],
    ["pine nuts (chilgoza)", "chilgoza"],
    ["makhana (fox nuts)", "makhana"],
    ["dates", "khajoor", "chuara"],
    ["dried berries", "cranberry", "blueberry"],
    ["mixed dry fruits", "trail mix", "panchmeva"],
    ["gahat dal (horse gram)", "gahat dal", "kulthi", "kulath", "gahath"],
    [
      "bhatt dal (black soybean)",
      "bhatt dal",
      "bhat dal",
      "kala bhatt",
      "soyabean",
    ],
    ["lobia", "sonta", "black eyed peas", "cowpea"],
    ["urad dal", "black gram"],
    ["masoor dal", "malka", "red lentils"],
    ["moong dal", "green gram"],
    ["toor dal", "arhar", "tor dal"],
    ["chickpeas", "chana", "kabuli", "chole", "besan"],
    ["pahadi dals", "daal", "pulses", "lentils"],
    ["mandua (ragi)", "ragi", "mandua atta", "madua", "finger millet", "koda"],
    ["jhangora (barnyard millet)", "jhangora", "sanwa", "samak"],
    ["chaulai (amaranth)", "chaulai", "ramdana", "rajgira"],
    ["kuttu (buckwheat)", "kuttu", "ogal", "phaphar"],
    ["foxtail millet", "kangni", "kauni"],
    ["bajra and jowar", "bajra", "jowar", "pearl millet", "sorghum"],
    ["barley", "jau", "sattu"],
    ["quinoa", "oats"],
    [
      "pahadi rice",
      "red rice",
      "lal chawal",
      "brown rice",
      "basmati",
      "chawal",
      "rice",
    ],
    ["wheat flour", "gehu", "gehun", "multigrain atta", "chakki atta", "atta"],
    ["sesame (til)", "til", "bhangjeer", "perilla"],
    ["flax seeds", "alsi", "linseed"],
    ["hemp seeds", "bhang seeds", "hemp", "bhang"],
    [
      "chia and other seeds",
      "chia",
      "seeds",
      "pumpkin seeds",
      "sunflower seeds",
    ],
    ["nettle", "bichhu ghas", "kandali", "sisunak", "bichu"],
    ["ashwagandha"],
    ["giloy", "guduchi"],
    ["triphala", "harad", "baheda"],
    ["amla", "gooseberry", "chyawanprash"],
    ["moringa", "sahjan"],
    ["arjuna bark", "arjun chaal"],
    ["brahmi", "shatavari", "reetha", "shikakai", "bhringraj"],
    ["beetroot powder"],
    ["jaggery", "gud", "gur", "khand", "shakkar"],
    ["badi", "wadi", "mungodi", "papad"],
  ],
};

// Words that say nothing about which product is meant.
const filler = new Set(
  "a and the of for with buy price rate online best quality good pure natural original real fresh raw organic wild local home made homemade desi powder nut nuts pahadi pahari himalayan himalaya himalayas uttarakhand himachal kumaoni garhwali dearpahad dear pahad product products item items ka ki ke se".split(
    " ",
  ),
);

const split = (text: string) =>
  text
    .toLowerCase()
    .replaceAll(/['’]/g, "")
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean);

/** The words that matter. Amounts such as "500g" or "1 kg" are left out too. */
function mainWords(search: string) {
  return split(search).filter(
    (word) =>
      !filler.has(word) &&
      !/^\d+(g|gm|gms|gram|grams|kg|ml|l|ltr)?$/.test(word) &&
      !/^(g|gm|gms|gram|grams|kg|ml|ltr|litre)$/.test(word),
  );
}

/** Number of letters to change, add, leave out or swap with the next one to get from one word to the other. */
function distance(a: string, b: string) {
  let before: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const change = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + change);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = last;
    last = row;
  }
  return last[b.length];
}

const singular = (word: string) =>
  word.length > 3 ? word.replace(/s$/, "") : word;

/** 2 for the same word, also in the plural, 1 for its beginning or a small typing mistake, 0 for another word. */
function likeness(one: string, other: string) {
  const [typed, word] = [singular(one), singular(other)];
  if (typed === word) return 2;
  if (typed.length >= 4 && word.startsWith(typed)) return 1;
  const longer = Math.max(typed.length, word.length);
  const allowed = longer >= 9 ? 2 : longer >= 5 ? 1 : 0;
  return allowed > 0 &&
    typed[0] === word[0] &&
    Math.abs(typed.length - word.length) <= allowed &&
    distance(typed, word) <= allowed
    ? 1
    : 0;
}

/** How well all of the typed words are found among the others: 0 when one is missing, at most 2. */
function findWords(typed: string[], words: string[]) {
  if (typed.length === 0) return 0;
  let sum = 0;
  for (const one of typed) {
    const best = Math.max(0, ...words.map((word) => likeness(one, word)));
    if (best === 0) return 0;
    sum += best;
  }
  return sum / typed.length;
}

/** Every word that counts is in the product's names or category, small typing mistakes allowed. */
export function isNamed(product: Product, search: string) {
  const { name, localName, category, searchKeywords } = product;
  const names = split(
    `${name} ${localName ?? ""} ${category} ${searchKeywords}`,
  );
  const words = mainWords(search);
  // "Pure himalayan" fits everything we sell.
  return words.length === 0 || findWords(words, names) > 0;
}

/** The product a search is about, if that is one we do not sell yet, and the line for it. */
export function findComingSoon(search: string) {
  const typed = mainWords(search);
  let found: { name: string; line: string } | undefined;
  let bestScore = 0;

  const all = Object.entries(comingSoon).flatMap(([line, products]) =>
    products.map((names) => ({ line, names })),
  );
  for (const { line, names } of all) {
    for (const name of names) {
      const words = split(name);
      const main = words.filter((word) => !filler.has(word));
      // Either all that was typed belongs to the name, or the whole name is part of what was typed.
      // Of two such names the one with more words in common counts.
      const inName = findWords(typed, main) * typed.length;
      const nameIn = findWords(main, typed) * main.length;
      const score = Math.max(inName, nameIn) - (inName && nameIn ? 0 : 0.5);
      if (score > bestScore) {
        bestScore = score;
        found = { name: names[0], line };
      }
    }
  }
  return found;
}
