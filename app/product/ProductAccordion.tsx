"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const keyBenefits = [
  "Long-lasting scent that stays fresh for up to 12 hours",
  "Crafted with certified, quality-checked fragrance oils",
  "Cruelty-free and never tested on animals",
  "Elegant, refillable bottle designed for everyday luxury",
];

const ingredients = [
  "Alcohol Denat.",
  "Aqua (Water)",
  "Parfum (Fragrance)",
  "Limonene",
  "Linalool",
  "Citral",
  "Coumarin",
  "Benzyl Alcohol",
];

const faqs = [
  {
    question: "How long does the fragrance last on skin?",
    answer:
      "On average the scent lasts between 8 to 12 hours depending on your skin type and the climate you're in. Applying to pulse points such as the wrists and neck helps it last longer.",
  },
  {
    question: "Is this product cruelty-free?",
    answer:
      "Yes. All our fragrances are certified cruelty-free and are never tested on animals at any stage of production.",
  },
  {
    question: "Can I return the product if I don't like the scent?",
    answer:
      "We accept returns on unopened, unused products within 14 days of delivery. Please check our returns policy page for full details.",
  },
  {
    question: "Is the bottle refillable?",
    answer:
      "Yes, this bottle is designed to be refillable. Refill options are available separately through our website.",
  },
];

const ProductAccordion: React.FC = () => {
  return (
    <section className="w-full bg-white px-4 pt-4 pb-2">
      <div className="max-w-5xl mx-auto">
        <Accordion className="w-full">
          <AccordionItem value="description">
            <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
              DESCRIPTION
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Coco Noir by Chanel Paris is a captivating oriental fragrance that
              blends deep, dark elegance with warm sensuality. Notes of
              grapefruit and bergamot open the composition, unfolding into a
              heart of rose and jasmine, before settling into a rich base of
              sandalwood and white musk. A signature scent for those who favor
              bold, timeless sophistication.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="benefits">
            <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
              KEY BENEFITS
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {keyBenefits.map((benefit, i) => (
                  <li key={i}>{benefit}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="ingredients">
            <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
              INGREDIENTS
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2">
                {ingredients.map((ingredient, i) => (
                  <span
                    key={i}
                    className="text-[11px] sm:text-xs bg-neutral-100 text-slate-600 px-3 py-1"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="faqs">
            <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
              FAQ's
            </AccordionTrigger>
            <AccordionContent>
              <Accordion className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-xs sm:text-sm font-medium text-neutral-800">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
};

export default ProductAccordion;
