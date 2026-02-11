"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/utils/cn";
import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import { Input } from "@/components/ui";
import { Textarea } from "@/components/ui";
import { Button } from "@/components/ui";
import { Stack } from "@/components/ui";
import type { ContactSectionProps as ContactSectionConfig } from "@/lib/cms/sectionTypes";
import styles from "./ContactSection.module.css";

const useHubSpotForm =
  typeof process.env.NEXT_PUBLIC_USE_HUBSPOT_CONTACT_FORM !== "undefined" &&
  process.env.NEXT_PUBLIC_USE_HUBSPOT_CONTACT_FORM === "1";

const hubSpotPortalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID ?? "";
const hubSpotFormId = process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID ?? "";

interface NativeFormData {
  name: string;
  email: string;
  message: string;
}

function NativeContactForm({
  formTitle,
  onSubmitSuccess,
}: {
  formTitle?: string;
  onSubmitSuccess?: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors } } = useForm<NativeFormData>();

  const onSubmit = async (data: NativeFormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        onSubmitSuccess?.();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className={styles.formWrap}>
      {formTitle && (
        <Heading level={2} size="xl" className={styles.formTitle}>
          {formTitle}
        </Heading>
      )}
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack gap="md" direction="vertical">
          <Input
            id="contact-name"
            label="Name"
            required
            {...register("name", { required: true })}
            placeholder="Your name"
            aria-invalid={errors.name ? "true" : undefined}
          />
          <Input
            id="contact-email"
            label="Email"
            type="email"
            required
            {...register("email", { required: true })}
            placeholder="you@example.com"
            aria-invalid={errors.email ? "true" : undefined}
          />
          <Textarea
            id="contact-message"
            label="Message"
            required
            {...register("message", { required: true })}
            placeholder="Your message"
            rows={4}
            aria-invalid={errors.message ? "true" : undefined}
          />
          <Button variant="primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </Button>
          {status === "success" && (
            <Text size="base" as="p" className={styles.formStatus} role="status">
              Thank you. Your message has been sent.
            </Text>
          )}
          {status === "error" && (
            <Text size="base" as="p" className={styles.formError} role="alert">
              Something went wrong. Please try again.
            </Text>
          )}
        </Stack>
      </form>
    </div>
  );
}

function HubSpotEmbed({ formId, portalId }: { formId: string; portalId: string }) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    if (!shouldLoad || !containerRef.current) return;

    const mountForm = () => {
      const w = window as unknown as { hbspt?: { forms?: { create: (opts: unknown) => void } } };
      if (w.hbspt?.forms?.create && containerRef.current) {
        w.hbspt.forms.create({
          region: "eu1",
          portalId,
          formId,
          target: containerRef.current,
        });
      }
    };

    if (scriptLoadedRef.current) {
      mountForm();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://js.hsforms.net/forms/v2.js";
    script.async = true;
    script.onload = () => {
      scriptLoadedRef.current = true;
      mountForm();
    };
    document.body.appendChild(script);
  }, [shouldLoad, portalId, formId]);

  return (
    <div className={styles.formWrap}>
      {!shouldLoad ? (
        <div className={styles.hubspotLazy}>
          <Button
            variant="secondary"
            type="button"
            onClick={() => setShouldLoad(true)}
          >
            Load contact form
          </Button>
          <Text size="sm" as="p" className={styles.hubspotA11y}>
            Form is provided by HubSpot. It will load on interaction and may have different accessibility behavior.
          </Text>
        </div>
      ) : (
        <div
          ref={containerRef}
          className={styles.hubspotContainer}
          aria-busy="true"
          aria-live="polite"
          aria-label="HubSpot contact form"
        >
          Loading form…
        </div>
      )}
    </div>
  );
}

export function ContactSection(props: ContactSectionConfig) {
  const {
    title,
    formTitle,
    details = [],
    theme,
    paddingY,
    anchorId,
    primaryCta,
    secondaryCta,
  } = props;

  return (
    <SectionWrapper
      theme={theme}
      paddingY={paddingY}
      anchorId={anchorId}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
    >
      <div className={styles.split}>
        {useHubSpotForm && hubSpotPortalId && hubSpotFormId ? (
          <HubSpotEmbed formId={hubSpotFormId} portalId={hubSpotPortalId} />
        ) : (
          <NativeContactForm formTitle={formTitle} />
        )}
        {(title || details.length > 0) && (
          <aside
            className={cn(
              styles.details,
              theme === "muted" && styles.detailsMuted,
              theme === "inverse" && styles.detailsInverse
            )}
          >
            {title && (
              <Heading level={2} size="xl" className={styles.detailsTitle}>
                {title}
              </Heading>
            )}
            {details.length > 0 && (
              <dl className={styles.dl}>
                {details.map((d, i) => (
                  <div key={i} className={styles.detail}>
                    <dt className={styles.dt}>{d.label}</dt>
                    <dd className={styles.dd}>
                      <Text size="base" as="span">
                        {d.value}
                      </Text>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </aside>
        )}
      </div>
    </SectionWrapper>
  );
}
