"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Product } from "@/types/product";

function splitToList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((line) => line.trim())
    .filter(Boolean);
}

interface ProductAccordionProps {
  product: Product;
}

const ProductAccordion: React.FC<ProductAccordionProps> = ({ product }) => {
  const benefitsList = splitToList(product.benefits);
  const ingredientsList = splitToList(product.ingredients);

  return (
    <section className="w-full bg-white px-4 pt-4 pb-2">
      <div className="max-w-5xl mx-auto">
        <Accordion className="w-full">
          {product.description && (
            <AccordionItem value="description">
              <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
                DESCRIPTION
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.description}
              </AccordionContent>
            </AccordionItem>
          )}

          {benefitsList.length > 0 && (
            <AccordionItem value="benefits">
              <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
                KEY BENEFITS
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {benefitsList.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {ingredientsList.length > 0 && (
            <AccordionItem value="ingredients">
              <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
                INGREDIENTS
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-wrap gap-2">
                  {ingredientsList.map((ingredient, i) => (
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
          )}

          {product.faqs.length > 0 && (
            <AccordionItem value="faqs">
              <AccordionTrigger className="text-sm sm:text-base lg:text-xl tracking-wider leading-5 font-serif font-semibold text-neutral-900">
                FAQ's
              </AccordionTrigger>
              <AccordionContent>
                <Accordion className="w-full">
                  {product.faqs.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id}>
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
          )}
        </Accordion>
      </div>
    </section>
  );
};

export default ProductAccordion;
