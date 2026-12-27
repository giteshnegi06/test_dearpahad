export type Section = {
  title: string;
  text?: string[];
  points?: string[];
  steps?: string[];
};

export type Source = { name: string; url: string };

export type Article = {
  slug: string;
  title: string;
  /** Shown under the title and to search engines. */
  summary: string;
  seoTitle: string;
  /** Address of the product it is about. */
  product: string;
  image: { src: string; alt: string };
  /** Such as "2026-12-27". */
  published: string;
  /** The whole answer in a few sentences, shown first. It has to make sense when it is quoted alone. */
  inShort: string;
  sections: Section[];
  /** Pages that back the facts. Open a page and read it before you add it. */
  sources: Source[];
  /** Tells search engines that the page is a recipe. The page has to show the same. */
  recipe?: {
    name: string;
    servings: string;
    /** Minutes, without the soaking. */
    prepare: number;
    cook: number;
    /** Titles of the sections with the ingredients and the steps. */
    ingredients: string;
    method: string;
  };
};

/** Also behind the nutrition values of the products. */
export const indianTables: Source = {
  name: "Indian Food Composition Tables 2017, National Institute of Nutrition",
  url: "https://nin.res.in/ebooks/IFCT2017.pdf",
};

const photo = (name: string, alt: string) => ({
  src: `/images/products/gallery/${name}.webp`,
  alt,
});

/**
 * Articles of the journal, the first one on top. They say what is true of the food itself. Nothing in
 * them may promise an effect on health, or name a village or a farmer we do not know.
 */
export const articles: Article[] = [
  {
    slug: "how-to-cook-rajma",
    title: "How to cook rajma, the slow pahadi way",
    summary:
      "How long to soak rajma, how to cook it safely, and a plain rajma chawal for four.",
    seoTitle: "How to Cook Rajma: Soaking & Rajma Chawal Recipe | Dear Pahad",
    product: "himalayan-rajma",
    image: photo(
      "himalayan-rajma-serving",
      "Bowl of rajma curry with coriander, next to steamed rice",
    ),
    published: "2026-12-27",
    inShort:
      "Soak dry rajma for 8 to 12 hours and pour the soaking water away. Cook it in fresh water: 25 to 30 minutes in a pressure cooker, until a bean crushes easily. In an open pot, boil it hard for 30 minutes and then simmer it until it is completely soft. 200 g of dry beans are enough for four people.",
    sections: [
      {
        title: "First, the soaking",
        text: [
          "Good rajma starts the evening before. Rinse the beans, cover them with three times as much water and leave them for 8 to 12 hours. They swell, cook evenly and keep their skins.",
          "Pour the soaking water away and cook the beans in fresh water. If you forgot to soak them, boil them for 5 minutes, leave them covered for an hour, drain them and go on from there.",
        ],
      },
      {
        title: "Why rajma has to boil",
        text: [
          "Raw kidney beans hold a natural toxin called lectin, which upsets the stomach badly. Hard boiling destroys it. A pressure cooker takes care of that. At 100 °C it takes 10 minutes. In an open pot, food safety advisers recommend 30 minutes of hard boiling, so that every bean gets hot enough. After that, let them simmer until they are completely soft.",
          "Do not put dry or only soaked beans into a slow cooker. It does not get hot enough.",
        ],
      },
      {
        title: "What you need for four",
        points: [
          "200 g dry rajma",
          "2 tablespoons ghee",
          "1 teaspoon cumin seeds",
          "2 onions, finely chopped",
          "1 tablespoon ginger and garlic, crushed",
          "3 tomatoes, chopped or puréed",
          "1 teaspoon coriander powder",
          "half a teaspoon each of turmeric and red chilli powder",
          "half a teaspoon garam masala",
          "salt, and fresh coriander to finish",
          "steamed rice to serve",
        ],
      },
      {
        title: "How to cook it",
        steps: [
          "Soak the rajma for 8 to 12 hours, then drain it.",
          "Pressure-cook it with a little salt in fresh water, about two fingers above the beans, until a bean crushes easily between your fingers. This takes about 25 to 30 minutes, longer for old beans. Keep the water.",
          "Heat the ghee, let the cumin crackle and fry the onions slowly until they are deep golden.",
          "Add ginger and garlic, a minute later the tomatoes and the ground spices except the garam masala. Fry until the ghee comes out at the sides.",
          "Add the beans with their water. Crush a spoonful of them against the pot, which makes the gravy thick.",
          "Simmer for 20 to 30 minutes on a low flame. Stir in the garam masala, taste for salt and finish with coriander.",
        ],
      },
      {
        title: "Better the next day",
        text: [
          "Rajma thickens as it stands and tastes even rounder the day after. Keep it in the fridge, add a little water when you warm it, and bring it to the boil once.",
        ],
      },
    ],
    sources: [
      {
        name: "Cooking red kidney beans safely, University of California Master Food Preservers",
        url: "https://ucanr.edu/site/uc-master-food-preservers-central-sierra/article/preserve-it-series-cook-red-kidney-beans",
      },
    ],
    recipe: {
      name: "Pahadi rajma chawal",
      servings: "4",
      prepare: 15,
      cook: 60,
      ingredients: "What you need for four",
      method: "How to cook it",
    },
  },
  {
    slug: "kodo-millet-guide",
    title: "Kodo millet, the small grain with many names",
    summary:
      "What kodo millet is, what it is called in Hindi and in the hills, and how to use its flour.",
    seoTitle: "Kodo Millet: Hindi Name, Uses & Flour Recipes | Dear Pahad",
    product: "kodo-millet-flour",
    image: photo(
      "kodo-millet-flour-ingredient",
      "Wooden scoop of millet flour beside whole millet grains",
    ),
    published: "2026-12-27",
    inShort:
      "Kodo millet is a small, round grain from India with the botanical name Paspalum scrobiculatum. In Hindi it is called kodo, in Tamil varagu. It holds no gluten and has about 8.9 g of protein in 100 g. The flour is used for rotis, dosa and porridge. Kodo is not the same as koda or mandua, which is finger millet.",
    sections: [
      {
        title: "What kodo millet is",
        text: [
          "Kodo is a small, round grain that has been grown in India for a very long time. Its botanical name is Paspalum scrobiculatum. The plant is content with little water and poor soil, which made it a safe harvest for families on dry land.",
        ],
      },
      {
        title: "Kodo millet in Hindi, and a mix-up",
        text: [
          "In Hindi it is कोदो, kodo or kodon. In Tamil it is varagu, in Telugu arikelu and in Kannada harka.",
          "In the hills, take care with the names: koda and kodra there often mean finger millet, also called mandua or ragi, whose flour is dark. Kodo is a different grain. Its flour is lighter, and it tastes milder.",
        ],
      },
      {
        title: "What is in it",
        text: [
          "100 g of the grain have about 332 kcal, 8.9 g of protein and 6.4 g of fibre, according to the Indian Food Composition Tables of 2017. Kodo has no gluten. That makes it a grain for people who avoid wheat, and it is also why its dough behaves differently.",
        ],
      },
      {
        title: "Kodo roti",
        steps: [
          "Mix a cup of flour with a pinch of salt and pour in hot water little by little, until you have a soft dough.",
          "Cover it for 10 minutes. The flour drinks the water and holds together better.",
          "Press a ball of dough flat between your palms or on a piece of cloth. Wet hands help with the edges.",
          "Bake it on a hot tawa until both sides have brown spots, and brush it with ghee.",
        ],
      },
      {
        title: "Three more ways",
        points: [
          "Dosa or cheela: swap a third of your usual batter flour for kodo.",
          "Porridge: stir two spoons of flour into cold milk or water, then cook it for 5 to 7 minutes.",
          "Pancakes and biscuits: mix it half and half with wheat flour for a nutty taste.",
        ],
      },
    ],
    sources: [
      indianTables,
    ],
  },
  {
    slug: "what-is-a2-ghee",
    title: "What is A2 ghee?",
    summary:
      "What A2 means, what makes ghee grainy, and how to keep and use a jar of it.",
    seoTitle: "What Is A2 Ghee? Meaning, Texture & Storage | Dear Pahad",
    product: "a2-gir-cow-ghee",
    image: photo(
      "a2-gir-cow-ghee-ingredient",
      "Spoon lifting soft, grainy ghee out of a jar",
    ),
    published: "2026-12-27",
    inShort:
      "A2 ghee is ghee made from the milk of cows that carry the A2 form of beta-casein, a milk protein. Indian breeds such as Gir mostly do. The name tells you about the cow, not about an effect on your health: ghee is about 99.5 percent fat and holds hardly any protein, A1 or A2.",
    sections: [
      {
        title: "What A2 means",
        text: [
          "Milk holds a protein called beta-casein, and it comes in two common forms, A1 and A2. The milk of Indian breeds such as Gir has mostly the A2 form. In a study of 1,000 milk samples from 2023, 93 percent of the Gir samples had only the A2 gene, more than in any other breed tested. Ghee made from that milk is called A2 ghee.",
          "One thing belongs to the honest answer. Ghee is almost pure fat, and very little of any milk protein stays in it. So A2 tells you which cows the milk came from. It does not make ghee a medicine, and we do not sell it as one.",
        ],
      },
      {
        title: "Who the Gir cow is",
        text: [
          "Gir cows are named after the Gir forest in Gujarat. You know them by their rounded forehead, their long ears that curl like a leaf, and their calm way of standing in the heat.",
        ],
      },
      {
        title: "Why ghee turns grainy",
        text: [
          "Different fats in ghee become solid at different temperatures. When a jar cools slowly, some of them form small crystals, and you get the grainy texture called danedar. In summer the same jar can be half liquid. Neither is a fault, and grains alone do not prove that a ghee is pure.",
        ],
      },
      {
        title: "How to use it",
        points: [
          "On hot roti, khichdi or plain rice, added at the end for the smell",
          "For tempering: ghee takes the heat that cumin and garlic need",
          "For roasting suji, besan or nuts, where butter would burn",
        ],
      },
      {
        title: "How to keep it",
        text: [
          "A closed jar in a cool, dry cupboard is enough. Take a clean and dry spoon every time, because a drop of water does more harm to ghee than a warm day. If it smells sour or stale, do not use it any more.",
        ],
      },
    ],
    sources: [
      {
        name: "A1 and A2 variants of the beta-casein gene in Indian cattle breeds, Animal Biotechnology, 2023",
        url: "https://pubmed.ncbi.nlm.nih.gov/37071545/",
      },
      {
        name: "FoodData Central, U.S. Department of Agriculture",
        url: "https://fdc.nal.usda.gov/",
      },
    ],
  },
  {
    slug: "how-to-store-and-soak-walnuts",
    title: "Walnuts: keep them fresh, soak them, use them up",
    summary:
      "Where walnuts stay fresh, whether to soak them, and how to tell a good one from an old one.",
    seoTitle: "Walnuts (Akhrot): How to Store & Soak Them | Dear Pahad",
    product: "walnuts",
    image: photo(
      "walnuts-ingredient",
      "Shelled walnut halves spilling from a wooden bowl",
    ),
    published: "2026-12-27",
    inShort:
      "Keep shelled walnuts tightly closed, away from warmth and light. They last a few weeks in a cool cupboard, up to a year in the fridge and about two years in the freezer. You do not have to soak them. A night in water makes them softer and less bitter. Walnuts that smell like old paint are too old to eat.",
    sections: [
      {
        title: "Why walnuts turn bitter",
        text: [
          "Almost two thirds of a walnut is oil. Warmth, light and air make that oil go stale, and shelled kernels no longer have their shell to protect them. The taste turns sharp, a little like old paint. Once that has happened, nothing brings the nut back.",
          "A slight bite is something else. It sits in the thin brown skin and is part of every walnut.",
        ],
      },
      {
        title: "Where to keep them",
        points: [
          "For the next few weeks: in a closed jar, in a cool and dark cupboard",
          "For up to a year: in the fridge, tightly closed, because nuts take on the smell of other food",
          "For about two years: in the freezer. They do not freeze hard, and you can use them straight away",
        ],
      },
      {
        title: "Soaked or not?",
        text: [
          "Both are fine. Soaked overnight, walnuts turn soft and lose some of the bitterness of the skin, which many families like in the morning. Drain them, and eat them the same day. Dry, they keep their crunch and suit salads and baking better.",
        ],
      },
      {
        title: "How many are a portion",
        text: [
          "A small handful, about 30 g or 14 halves. Going by the Indian Food Composition Tables, that is roughly 200 kcal and between 4 and 5 g of protein.",
        ],
      },
      {
        title: "Five ways to use them up",
        points: [
          "Roast them for 6 to 8 minutes in a dry pan on a low flame, then salt them",
          "Grind them with garlic, green chilli and curd into a quick chutney",
          "Fold them into suji halwa or banana bread",
          "Crush them over dahi with a sliced pear",
          "Add them to a pulao for the last 5 minutes",
        ],
      },
    ],
    sources: [
      {
        name: "Storing and preserving fresh nuts, University of California",
        url: "https://ucanr.edu/blog/food-blog/article/storing-and-preserving-fresh-nuts",
      },
      indianTables,
    ],
  },
  {
    slug: "gutti-ka-tel-apricot-oil",
    title: "Gutti ka tel, the oil inside the apricot stone",
    summary:
      "Where apricot oil comes from, how people in the hills use it, and how to try it for the first time.",
    seoTitle: "Gutti Ka Tel: Apricot Oil for Skin & Hair | Dear Pahad",
    product: "apricot-oil",
    image: photo(
      "apricot-oil-ingredient",
      "Fresh apricots, one cut open, with their stones and kernels",
    ),
    published: "2026-12-27",
    inShort:
      "Gutti ka tel is the hill name for apricot oil, pressed from the kernel inside the apricot stone. It is a light oil for skin and hair. Press two or three drops into damp skin, or work a teaspoon through scalp and hair and wash it out after half an hour. Try one drop on your arm first, and do not eat it.",
    sections: [
      {
        title: "Nothing of the apricot is wasted",
        text: [
          "In apricot country the fruit is eaten fresh or dried on the roofs, and the stones are kept. Inside each one lies a kernel that looks like a small almond. Pressed, these kernels give a clear, golden oil. In the hills it is known as gutti ka tel, and elsewhere as chulu or khubani oil.",
        ],
      },
      {
        title: "How to use it on skin",
        steps: [
          "Try it first: one drop on the inside of your arm, then wait a day.",
          "Warm two or three drops between your palms.",
          "Press them into damp skin, best after a bath. Damp skin needs less oil.",
        ],
      },
      {
        title: "How to use it on hair",
        text: [
          "Work a teaspoon through your scalp and the lengths, leave it for half an hour or longer, and wash it out. For dry ends, one drop rubbed between the fingers is enough, without washing.",
        ],
      },
      {
        title: "What to look out for",
        points: [
          "Our oil is for skin and hair. Do not eat it, and keep it away from children.",
          "Apricot kernels are related to almonds. Ask your doctor first if you have an allergy to nuts or stone fruit.",
          "Do not put it on broken or irritated skin.",
          "Keep the bottle closed, cool and out of the sun. Throw it away once it smells sharp.",
        ],
      },
    ],
    sources: [
      {
        name: "Wild apricot kernel oil in a massage cream, Journal of Pharmacognosy and Phytochemistry, 2019",
        url: "https://www.phytojournal.com/archives/2019.v8.i1.6888/formulation-and-evaluation-of-wild-apricot-kernel-oil-based-massage-cream",
      },
    ],
  },
];

export const getArticle = (slug: string) =>
  articles.find((article) => article.slug === slug);
