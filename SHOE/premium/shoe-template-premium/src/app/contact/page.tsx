"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  useSiteData,
  contentObject,
  contentText,
} from "@/lib/siteDataContext";
import { toast } from "sonner";

export default function ContactPage() {
  const siteData = useSiteData();
  const content = contentObject(siteData.content);
  const contact = contentObject(content.contact);

  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const projectId = siteData.project?.id?.trim();

    try {
      if (projectId) {
        await fetch("/site-contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId,
            name: String(formData.get("name") ?? ""),
            email: String(formData.get("email") ?? ""),
            subject: String(formData.get("subject") ?? ""),
            message: String(formData.get("message") ?? ""),
          }),
        });
      } else {
        // Mock delay for preview
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setIsSubmitted(true);
      toast.success("Thank you! Your message has been sent successfully.");
      form.reset();
    } catch {
      toast.error("Could not send message. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const common = contentObject(content.common);
  const whatsappNumber = contentText(common.whatsappNumber) || "15559876543";

  return (
    <div
      data-preview-page-key="contact"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge
          variant="outline"
          className="rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
        >
          <span data-preview-field-path="contact.badge">
            {contentText(contact.badge)}
          </span>
        </Badge>
        <h1
          data-preview-field-path="contact.heading"
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground"
        >
          {contentText(contact.heading)}
        </h1>
        <p
          data-preview-field-path="contact.intro"
          className="text-sm sm:text-base text-muted-foreground leading-relaxed"
        >
          {contentText(contact.intro)}
        </p>
      </div>

      {/* Two-Column Modern Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-7 bg-card rounded-3xl border border-border/80 p-6 sm:p-10 shadow-2xs">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground">
                Message Received with Care!
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Thank you for reaching out. A fitting guide or support member will
                reply to your email within 1 business day.
              </p>
              <Button
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="rounded-2xl border-border text-xs mt-4"
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              data-marketplace-contact-disabled
              className="space-y-5"
            >
              <h2
                data-preview-field-path="contact.formTitle"
                className="font-heading text-xl font-bold text-foreground mb-4"
              >
                {contentText(contact.formTitle)}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label data-preview-static="Contact form name input label" className="text-xs font-semibold text-foreground">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    data-preview-static="Contact form name text field"
                    required
                    placeholder="Aria Montgomery"
                    className="w-full rounded-2xl h-11 px-4 bg-background/70 border border-border/80 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label data-preview-static="Contact form email input label" className="text-xs font-semibold text-foreground">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    data-preview-static="Contact form email text field"
                    required
                    placeholder="aria@example.com"
                    className="w-full rounded-2xl h-11 px-4 bg-background/70 border border-border/80 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label data-preview-static="Contact form subject input label" className="text-xs font-semibold text-foreground">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  data-preview-static="Contact form subject text field"
                  placeholder="Sizing help / Order inquiry"
                  className="w-full rounded-2xl h-11 px-4 bg-background/70 border border-border/80 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div className="space-y-1.5">
                <label data-preview-static="Contact form message input label" className="text-xs font-semibold text-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  data-preview-static="Contact form message textarea field"
                  required
                  rows={5}
                  placeholder="Tell us what you're thinking or what shoe styles caught your eye..."
                  className="w-full rounded-2xl p-4 bg-background/70 border border-border/80 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold shadow-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {isLoading ? (
                  <span data-preview-static="Form submitting state">Sending message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span data-preview-field-path="contact.submitLabel">
                      {contentText(contact.submitLabel)}
                    </span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Info Cards & WhatsApp */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick WhatsApp Concierge Card */}
          <div className="rounded-3xl bg-emerald-700/10 border border-emerald-600/30 p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300 font-heading font-semibold text-base">
              <MessageCircle className="w-5 h-5 text-emerald-600" />
              <span data-preview-field-path="contact.whatsappConciergeTitle">
                {contentText(contact.whatsappConciergeTitle)}
              </span>
            </div>
            <p
              data-preview-field-path="contact.whatsappConciergeDescription"
              className="text-xs text-muted-foreground leading-relaxed"
            >
              {contentText(contact.whatsappConciergeDescription)}
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hi SoleCharm team! I have a question about your footwear."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              data-preview-static="WhatsApp action button link"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline pt-1"
            >
              Open WhatsApp Chat →
            </a>
          </div>

          {/* Contact Details Card */}
          <div className="rounded-3xl bg-card border border-border/80 p-6 space-y-5 shadow-2xs">
            <h3
              data-preview-static="Contact details card title"
              className="font-heading font-bold text-lg text-foreground"
            >
              Studio & Showroom
            </h3>

            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div>
                  <p
                    data-preview-static="Contact address label"
                    className="font-medium text-foreground text-xs"
                  >
                    SoleCharm Workshop
                  </p>
                  <p
                    data-preview-field-path="contact.address"
                    className="text-xs"
                  >
                    {contentText(contact.address)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div>
                  <p
                    data-preview-static="Contact email label"
                    className="font-medium text-foreground text-xs"
                  >
                    Email Inquiries
                  </p>
                  <a
                    href={`mailto:${contentText(contact.email)}`}
                    data-preview-field-path="contact.email"
                    className="text-xs hover:text-primary transition-colors"
                  >
                    {contentText(contact.email)}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div>
                  <p
                    data-preview-static="Contact phone label"
                    className="font-medium text-foreground text-xs"
                  >
                    Phone Line
                  </p>
                  <a
                    href={`tel:${contentText(contact.phone)}`}
                    data-preview-field-path="contact.phone"
                    className="text-xs hover:text-primary transition-colors"
                  >
                    {contentText(contact.phone)}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div>
                  <p
                    data-preview-static="Contact hours label"
                    className="font-medium text-foreground text-xs"
                  >
                    Visiting Hours
                  </p>
                  <p
                    data-preview-field-path="contact.hours"
                    className="text-xs"
                  >
                    {contentText(contact.hours)}
                  </p>
                </div>
              </div>
            </div>

            {/* Studio Pin Box */}
            <div className="pt-2">
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-secondary/60 border border-border/60 flex items-center justify-center text-center p-4">
                <div className="space-y-1">
                  <MapPin className="w-6 h-6 text-primary mx-auto animate-bounce" />
                  <p
                    data-preview-static="Flagship studio location header"
                    className="text-xs font-semibold text-foreground"
                  >
                    Portland Flagship Studio
                  </p>
                  <p
                    data-preview-static="Flagship studio street address note"
                    className="text-[11px] text-muted-foreground"
                  >
                    428 Artisan Way, Suite 104
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
