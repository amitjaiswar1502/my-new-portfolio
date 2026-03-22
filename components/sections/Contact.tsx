"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/portfolio/SectionShell";
import { SectionEyebrow } from "@/components/portfolio/SectionEyebrow";
import { DisplayHeading } from "@/components/portfolio/DisplayHeading";
import { ContactPanel } from "@/components/portfolio/ContactPanel";
import {
  MonolithInput,
  MonolithTextarea,
} from "@/components/portfolio/MonolithInput";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function Contact() {
  const { item, container } = useScrollReveal();
  const { contactSection, contact } = siteContent;

  return (
    <SectionShell id="contact" tone="canvas">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={item}
          className="max-w-4xl"
        >
          <SectionEyebrow>{contactSection.eyebrow}</SectionEyebrow>
          <DisplayHeading as="h2" size="xl" className="mt-4">
            {contactSection.title}
          </DisplayHeading>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-muted-foreground">
            {contactSection.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div variants={item}>
            <ContactPanel
              email={contact.email}
              phone={contact.phone}
              blurb={contact.blurb}
              availability={contact.availability}
              socials={contact.socials}
            />
          </motion.div>

          <motion.div variants={item} className="bg-surface-high p-8 sm:p-10">
            <p className="text-label-sm text-primary">Compose</p>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              Presentational form — no submission pipeline yet.
            </p>
            <form className="mt-8 space-y-8" aria-label="Contact form">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-label-sm text-muted-foreground">
                  Name
                </label>
                <MonolithInput
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-label-sm text-muted-foreground">
                  Email
                </label>
                <MonolithInput
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-label-sm text-muted-foreground">
                  Subject
                </label>
                <MonolithInput
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project brief"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-label-sm text-muted-foreground">
                  Message
                </label>
                <MonolithTextarea
                  id="contact-message"
                  name="message"
                  placeholder="Constraints, timeline, links."
                  required
                />
              </div>
              <Button type="button" className="w-full sm:w-auto">
                SEND TRANSMISSION
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
