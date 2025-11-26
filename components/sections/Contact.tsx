"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Mail, Linkedin, Github, Twitter } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="mb-16 text-center"
        >
          <h2 className="mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground text-content-wide mx-auto">
            Have a project in mind? Let's work together to bring it to life.
          </p>
        </motion.div>
        <div className="grid gap-12 md:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="space-y-6"
          >
            <div>
              <h3 className="mb-4 text-xl font-semibold">Contact Information</h3>
              <p className="mb-6 text-muted-foreground text-content">
                Feel free to reach out through any of these channels. I'm always
                open to discussing new projects and opportunities.
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:contact@example.com"
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-5 w-5" />
                  <span>contact@example.com</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="mb-4 text-lg font-semibold">Follow Me</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="rounded-full border p-3 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full border p-3 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full border p-3 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Card>
              <CardHeader>
                <CardTitle>Send a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and I'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Input type="text" placeholder="Your Name" required />
                  </div>
                  <div className="space-y-2">
                    <Input type="email" placeholder="Your Email" required />
                  </div>
                  <div className="space-y-2">
                    <Input type="text" placeholder="Subject" required />
                  </div>
                  <div className="space-y-2">
                    <textarea
                      className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Your Message"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

