import type { Faq } from "./faqs";
import { indianTables, type Source } from "./journal";

/** More about a product than the admin panel holds: for its page, and for search engines. */
export type ProductGuide = {
  /** Used until an SEO title is set in the admin panel. */
  seoTitle: string;
  /** Used until an SEO description is set there. The price and shipping are added behind it. */
  seoDescription: string;
  about: string[];
  facts: { label: string; value: string }[];
  storage: string;
  /** Typical values of the plain food from a public table, not an analysis of our packs. */
  nutrition?: {
    food: string;
    source: Source;
    values: { label: string; value: string }[];
  };
  faqs: Faq[];
  /** Address of the article about it, see journal.ts. */
  article: string;
};

/** By the address of the product. A product without an entry shows only what the admin panel holds. */
const guides: Record<string, ProductGuide> = {
  "apricot-oil": {
    seoTitle: "Apricot Oil (Gutti Ka Tel) for Skin & Hair | Dear Pahad",
    seoDescription:
      "Apricot kernel oil, called Gutti Ka Tel in the hills. A light body and hair oil for massage.",
    about: [
      "The oil comes from the kernel inside the apricot stone, not from the fruit. In the hills it has long been a household oil for massage and for hair, above all in the dry winter months.",
      "It is a light oil that spreads easily, so a few drops are enough. Use it on its own, or mix a little into your usual cream.",
    ],
    facts: [
      { label: "Also called", value: "Khubani oil, chulu oil" },
      { label: "Made from", value: "Apricot kernels" },
      { label: "Use", value: "Skin and hair only, not for eating" },
    ],
    storage:
      "Close the bottle well and keep it in a cool place away from sunlight. Oil that smells sharp or bitter is too old to use.",
    faqs: [
      {
        question: "Can I use apricot oil on my face?",
        answer:
          "Many people do. Try a drop on the inside of your arm first and wait a day. If your skin stays calm, use two or three drops on damp skin.",
      },
      {
        question: "Can I eat it or cook with it?",
        answer: "No. This oil is only for skin and hair.",
      },
      {
        question: "Is it safe with a nut allergy?",
        answer:
          "Apricot kernels are related to almonds. If you are allergic to nuts or stone fruit, please ask your doctor before you use it.",
      },
    ],
    article: "gutti-ka-tel-apricot-oil",
  },
  "a2-gir-cow-ghee": {
    seoTitle: "A2 Gir Cow Ghee Online | Dear Pahad",
    seoDescription:
      "Golden, grainy ghee made from the milk of Gir cows, for rotis, dal, tempering and everyday cooking.",
    about: [
      "Gir is an Indian breed of cow, easy to recognise by its rounded forehead and long, hanging ears. A2 is the name of a protein in the milk of such breeds.",
      "Ghee is butter that has been heated until the water is gone and the milk solids are taken out. What stays is almost pure fat with a nutty smell, which is why it keeps well and can take more heat than butter.",
    ],
    facts: [
      { label: "Made from", value: "Milk of Gir cows" },
      { label: "Contains", value: "Milk" },
      { label: "Texture", value: "Soft and grainy, liquid when warm" },
    ],
    storage:
      "Keep the jar closed in a dry, cool place. It does not need a fridge. Always use a clean, dry spoon, because water is what spoils ghee.",
    nutrition: {
      food: "ghee (butter oil)",
      source: {
        name: "FoodData Central, U.S. Department of Agriculture",
        url: "https://fdc.nal.usda.gov/",
      },
      values: [
        { label: "Energy", value: "876 kcal" },
        { label: "Fat", value: "99.5 g" },
        { label: "of which saturated", value: "61.9 g" },
        { label: "Carbohydrate", value: "0 g" },
        { label: "Protein", value: "0.3 g" },
      ],
    },
    faqs: [
      {
        question: "Why is my ghee grainy, or half liquid?",
        answer:
          "Both are natural. Ghee that cools slowly forms grains, called danedar, and in warm weather a part of it melts. Warm the jar gently and it turns smooth.",
      },
      {
        question: "Can I fry with it?",
        answer:
          "Yes. The milk solids that burn in butter are gone, so ghee is good for tempering, roasting and shallow frying.",
      },
      {
        question: "Can I eat it if I cannot have milk?",
        answer:
          "Ghee is made from milk and can hold traces of milk protein and lactose. With a milk allergy, please leave it out.",
      },
    ],
    article: "what-is-a2-ghee",
  },
  walnuts: {
    seoTitle: "Walnut Kernels (Akhrot Giri), Shelled | Dear Pahad",
    seoDescription:
      "Shelled walnut kernels, ready to eat. For snacking, breakfast bowls, halwa and baking.",
    about: [
      "Walnuts, akhrot in Hindi, have grown in Himalayan villages for generations, often as a few old trees beside the house. The kernels are what you get here: the shell is already off.",
      "A good walnut tastes mild and a little sweet. The thin brown skin gives it a slight bite, which softens when you soak the kernels overnight or roast them for a few minutes.",
    ],
    facts: [
      { label: "Hindi name", value: "Akhrot, akhrot giri" },
      { label: "Form", value: "Kernels without shell" },
      { label: "Contains", value: "Tree nuts" },
    ],
    storage:
      "Walnuts are rich in oil and turn bitter in warmth and light. Close the pack well after opening. In the fridge they stay fresh for much longer than on the shelf.",
    nutrition: {
      food: "walnut kernels",
      source: indianTables,
      values: [
        { label: "Energy", value: "671 kcal" },
        { label: "Fat", value: "64.3 g" },
        { label: "Carbohydrate", value: "10.1 g" },
        { label: "Dietary fibre", value: "5.4 g" },
        { label: "Protein", value: "14.9 g" },
      ],
    },
    faqs: [
      {
        question: "Do I have to soak walnuts?",
        answer:
          "No, you can eat them as they are. Soaking them overnight makes them softer and takes away some of the bitterness of the skin.",
      },
      {
        question: "How many walnuts are one portion?",
        answer:
          "A small handful, about 30 g or 14 halves. That is roughly 200 kcal.",
      },
      {
        question: "Why do some walnuts taste bitter?",
        answer:
          "A light bitterness comes from the skin. A sharp taste like old oil means that the nuts have been stored too warm or too long.",
      },
    ],
    article: "how-to-store-and-soak-walnuts",
  },
  "himalayan-rajma": {
    seoTitle: "Pahadi Rajma: Himalayan Red Kidney Beans | Dear Pahad",
    seoDescription:
      "Red kidney beans from the Himalayas for a thick, hearty rajma chawal. Soak overnight, then simmer slowly.",
    about: [
      "Rajma chawal is what many families in the hills cook on a day off: beans simmered until the gravy turns thick, and a plate of plain rice to go with it.",
      "The beans come dry, so they need a night in water. After that a pressure cooker does most of the work, and the masala does the rest.",
    ],
    facts: [
      { label: "Also called", value: "Red kidney beans, pahadi rajma" },
      { label: "Form", value: "Whole, dry beans" },
      { label: "Soaking", value: "8 to 12 hours" },
    ],
    storage:
      "Keep the beans dry in a closed jar, away from sunlight. Older beans are still good, they only need a little longer to turn soft.",
    nutrition: {
      food: "dry red rajma, before cooking",
      source: indianTables,
      values: [
        { label: "Energy", value: "299 kcal" },
        { label: "Fat", value: "1.8 g" },
        { label: "Carbohydrate", value: "48.6 g" },
        { label: "Dietary fibre", value: "16.6 g" },
        { label: "Protein", value: "19.9 g" },
      ],
    },
    faqs: [
      {
        question: "How long do I soak rajma?",
        answer:
          "8 to 12 hours in plenty of water. Pour that water away and cook the beans in fresh water.",
      },
      {
        question: "Can I cook it in a slow cooker?",
        answer:
          "Not from dry. Raw kidney beans hold a natural toxin that only hard boiling destroys, and a slow cooker does not get hot enough. Pressure-cook them, or boil them hard for 30 minutes and then simmer until completely soft.",
      },
      {
        question: "How much rajma do I need for four people?",
        answer:
          "About 200 g of dry beans. They more than double in weight when they are cooked.",
      },
    ],
    article: "how-to-cook-rajma",
  },
  "kodo-millet-flour": {
    seoTitle: "Kodo Millet Flour (Kodo Atta) | Dear Pahad",
    seoDescription:
      "Flour milled from kodo millet, for rotis, dosa, pancakes and warm porridge.",
    about: [
      "Kodo is one of India’s old small millets. It grows on dry, poor soil where wheat and rice give up, and it was everyday food in many villages long before millets were talked about in cities.",
      "The flour has a mild, slightly nutty taste. It holds no gluten, so the dough is softer than wheat dough and is pressed by hand more than rolled.",
    ],
    facts: [
      { label: "Hindi name", value: "Kodo, kodon" },
      { label: "Botanical name", value: "Paspalum scrobiculatum" },
      { label: "Form", value: "Flour" },
    ],
    storage:
      "Fill the flour into a dry, closed box and keep it cool. In warm and humid months the fridge is the better place.",
    nutrition: {
      food: "kodo millet grain",
      source: indianTables,
      values: [
        { label: "Energy", value: "332 kcal" },
        { label: "Fat", value: "2.6 g" },
        { label: "Carbohydrate", value: "66.2 g" },
        { label: "Dietary fibre", value: "6.4 g" },
        { label: "Protein", value: "8.9 g" },
      ],
    },
    faqs: [
      {
        question: "Does kodo millet contain gluten?",
        answer:
          "The grain itself has none. We cannot promise that no trace of wheat got in on the way, so please ask us before you order if you have coeliac disease.",
      },
      {
        question: "Why do my kodo rotis break?",
        answer:
          "Without gluten the dough does not stretch. Knead with hot water, let it rest for 10 minutes and press the rotis by hand. A little wheat flour helps, if you eat wheat.",
      },
      {
        question: "Is kodo the same as koda or mandua?",
        answer:
          "No. In the hills, koda and mandua mean finger millet, also called ragi. Kodo is another grain, and its flour is lighter.",
      },
    ],
    article: "kodo-millet-guide",
  },
};

export const getProductGuide = (slug: string): ProductGuide | undefined =>
  Object.hasOwn(guides, slug) ? guides[slug] : undefined;
