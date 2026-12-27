import { careEmail } from "./contact";
import type { Policy } from "./policies";
import { formatPrice } from "./price";

export type Faq = {
  question: string;
  answer: string;
  /** Page with more about it, shown after the answer. */
  link?: { label: string; href: string };
};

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

const shipping = ({ freeShippingFrom }: Policy): Faq => ({
  question: "When is shipping free?",
  answer: `Shipping is free on orders of ${formatPrice(freeShippingFrom)} and above. For other orders, the shipping charge is shown at checkout.`,
});

const payment = ({ payments }: Policy): Faq => ({
  question: "How can I pay for my order?",
  answer: `You can pay by ${payments}.`,
});

const range: Faq = {
  question: "What can I buy from dearpahad?",
  answer:
    "Dry fruits, ghee, grains, organic foods and herbal products, all handpicked Himalayan specialties.",
};

/** Shown on the home page. */
export const getFaqs = (policy: Policy): Faq[] => [
  sourcing,
  range,
  purity,
  testing,
  shipping(policy),
  payment(policy),
];

/** Shown on every product page. */
export const getProductFaqs = (policy: Policy): Faq[] => [sourcing, testing, shipping(policy), payment(policy)];

const shippingPage = { label: "Shipping & Delivery", href: "/shipping" };
const returnsPage = { label: "Returns & Refunds", href: "/returns" };

/**
 * All questions, shown on the FAQs page. The answers repeat what the shipping, returns and terms pages
 * promise, so change them together.
 */
export const getFaqGroups = (
  policy: Policy,
): { id: string; title: string; faqs: Faq[] }[] => [
  {
    id: "products",
    title: "Products",
    faqs: [
      sourcing,
      range,
      purity,
      testing,
      {
        question: "Will you add more products?",
        answer:
          "Yes, our shop is growing step by step. Search for what you miss, and we show you if it is coming soon.",
      },
    ],
  },
  {
    id: "using",
    title: "Using them",
    faqs: [
      {
        question: "How should I store the products?",
        answer:
          "Please follow the label on the pack. Every product has its own.",
      },
      {
        question: "Why has my ghee turned grainy?",
        answer:
          "Cold weather does that. It is natural and not a fault, and the ghee turns smooth again when you warm it.",
      },
      {
        question: "Can I cook with the apricot oil?",
        answer:
          "No. Our apricot oil (Gutti Ka Tel) is for skin and hair only. Please do not eat it.",
      },
      {
        question: "I have a food allergy. What should I know?",
        answer:
          "We sell nuts. Please read the label and ask us before you order.",
      },
    ],
  },
  {
    id: "orders",
    title: "Orders & payment",
    faqs: [
      payment(policy),
      {
        question: "Is it safe to pay online?",
        answer:
          "Online payments are handled by a payment provider. We do not see or store your card number or UPI PIN.",
      },
      {
        question: "Do the prices include GST?",
        answer:
          "Yes. Only a delivery charge can be added, and you see it at checkout before you pay.",
      },
      {
        question: "Can I cancel my order?",
        answer:
          "Yes, free of charge until your parcel leaves us, and we refund the full amount. After that we can no longer stop it.",
        link: returnsPage,
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    faqs: [
      shipping(policy),
      {
        question: "How long does delivery take?",
        answer: `Your parcel leaves us within ${policy.dispatchDays} working days. Most cities and towns take ${policy.deliveryDays} working days after that, hill districts and remote places ${policy.remoteDeliveryDays}.`,
        link: shippingPage,
      },
      {
        question: "Where do you deliver?",
        answer:
          "Across India, wherever our courier partners reach. We do not ship outside India yet.",
      },
      {
        question: "How can I follow my parcel?",
        answer:
          "Enter your order number and mobile number on our tracking page.",
        link: { label: "Track Order", href: "/track-order" },
      },
      {
        question: "Can I change my address after ordering?",
        answer:
          "Yes, until the parcel leaves us. Open the order in your account and choose “Change address”.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns",
    faqs: [
      {
        question: "What if my product arrives damaged or wrong?",
        answer: `Tell us within ${policy.reportHours} hours of delivery with our report form, and add photos of the box and the product. You get a replacement or a refund.`,
        link: { label: "Report a problem", href: "/support/report" },
      },
      {
        question: "Can I return food I do not like?",
        answer:
          "No. Food cannot go back on the shelf once it has left us, so we only take back products that have a fault.",
      },
      {
        question: "When do I get my refund?",
        answer: `Once it is approved, it takes ${policy.refundDays} working days. We pay it back the way you paid. For cash on delivery, we ask for a UPI ID or bank account.`,
      },
    ],
  },
  {
    id: "account",
    title: "Your account",
    faqs: [
      {
        question: "How do I log in?",
        answer: "Enter your mobile number or email address, then the code we send you. There is no password, and new customers get their account the same way.",
      },
      {
        question: "Where are my saved products?",
        answer:
          "Tap the heart on a product to save it. Log in, and your wishlist is the same on all your devices.",
        link: { label: "Wishlist", href: "/wishlist" },
      },
      {
        question: "Why can I only add 10 of one pack?",
        answer:
          `That is the most the cart takes of each size. If you need more, write to ${careEmail} before you order.`,
      },
    ],
  },
];
