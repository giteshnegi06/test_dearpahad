export type Faq = { question: string; answer: string };

const sourcing: Faq = {
  question: "Where do dearpahad products come from?",
  answer:
    "We source directly from the Himalayas and support regional farming communities.",
};

const purity: Faq = {
  question: "Are your products pure and natural?",
  answer:
    "Yes. They come to you unadulterated and untouched, the way nature intended, with no shortcuts and no factory imitations.",
};

const testing: Faq = {
  question: "Are your products tested?",
  answer:
    "Yes. Every batch goes through rigorous testing, so you can see the purity and not just believe it.",
};

const shipping: Faq = {
  question: "When is shipping free?",
  answer:
    "Shipping is free on all orders above ₹1999. For other orders, the shipping charge is shown at checkout.",
};

const payment: Faq = {
  question: "How can I pay for my order?",
  answer: "You can pay by UPI, card, NetBanking or cash on delivery.",
};

/** Shown on the home page. */
export const faqs: Faq[] = [
  sourcing,
  {
    question: "What can I buy from dearpahad?",
    answer:
      "Dry fruits, honey, ghee, grains, organic foods and herbal products, all handpicked Himalayan specialties.",
  },
  purity,
  testing,
  shipping,
  payment,
];

/** Shown on every product page. */
export const productFaqs: Faq[] = [sourcing, testing, shipping, payment];
