export type FaqItem = {
  question: string;
  answer: string;
};

import { allgemein } from "./faq/allgemein";
import { hochzeit } from "./faq/hochzeit";

export const faqContent: Record<"allgemein" | "hochzeit", FaqItem[]> = {
  allgemein,
  hochzeit,
};
