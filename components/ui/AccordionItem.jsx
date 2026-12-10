"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/*
  One question that opens and closes (FAQ).
  Styles are in styles/accordion.css.

  Usage:
    <AccordionItem question="How fast do you start?" defaultOpen>
      Day-to-day billing starts the same day you sign.
    </AccordionItem>
*/
export default function AccordionItem({ question, defaultOpen = false, className, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={cn("accordion-item", open && "is-open", className)} data-build="fill">
      <h3 className="accordion-question">
        <button
          type="button"
          className="accordion-button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <span data-build="text">{question}</span>
          <Plus className="accordion-icon" aria-hidden="true" />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="accordion-answer">{children}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
