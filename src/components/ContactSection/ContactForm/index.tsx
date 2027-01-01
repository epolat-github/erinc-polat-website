"use client";

import { Box } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { useSnackbar } from "notistack";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent } from "react";
import { sendEmail } from "@/app/actions/sendEmail";
import FormField, { fieldLabelSx } from "@/components/FormField";
import PillButton from "@/components/PillButton";
import { trackEvent } from "@/utils/analytics";
import colors from "@/utils/colors";
import { contactTopicKeys, type ContactTopic } from "../topics";

type ContactField = "name" | "email" | "message";
type FieldErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const visuallyHidden = {
    position: "absolute",
    width: "1px",
    height: "1px",
    p: 0,
    m: "-1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    border: 0,
} as const;

/** Remembers where a topic pill was pressed: its white fill opens from there. */
const setFillOrigin = (e: PointerEvent<HTMLElement>) => {
    const label = e.currentTarget;
    const pill = label.querySelector("input + span")?.getBoundingClientRect();
    if (!pill) return;
    label.style.setProperty("--fill-x", `${e.clientX - pill.left}px`);
    label.style.setProperty("--fill-y", `${e.clientY - pill.top}px`);
};

interface ContactFormProps {
    /** Id of the heading that names the form. */
    labelledBy: string;
}

const ContactForm = ({ labelledBy }: ContactFormProps) => {
    const locale = useLocale();
    const t = useTranslations("contact_form");
    const { enqueueSnackbar } = useSnackbar();
    const [isSubmittingForm, setIsSubmittingForm] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [formStatus, setFormStatus] = useState("");
    const [topic, setTopic] = useState<ContactTopic | null>(null);
    // Bot check: the server rejects submissions sent faster than a person can type.
    const formOpenedAt = useRef(0);

    useEffect(() => {
        formOpenedAt.current = Date.now();
    }, []);

    const clearFieldError = (field: ContactField) => {
        setFormStatus("");
        setFieldErrors((currentErrors) => {
            if (!currentErrors[field]) return currentErrors;

            const nextErrors = { ...currentErrors };
            delete nextErrors[field];
            return nextErrors;
        });
    };

    const validateForm = (formData: FormData) => {
        const errors: FieldErrors = {};
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();

        if (!name) errors.name = t("name_required_error");
        if (!email) {
            errors.email = t("email_required_error");
        } else if (!EMAIL_PATTERN.test(email)) {
            errors.email = t("email_invalid_error");
        }
        if (!message) errors.message = t("message_required_error");

        return errors;
    };

    const sendEmailHandler = async (
        form: HTMLFormElement,
        formData: FormData,
    ) => {
        try {
            setIsSubmittingForm(true);
            setFormStatus("");

            formData.set("elapsed_ms", String(Date.now() - formOpenedAt.current));
            const { data, error } = await sendEmail(formData);

            if (error) {
                trackEvent("contact_form_error", locale, { error_type: error.name });
                if (error?.name === "validation_error") {
                    setFormStatus(t("validation_error_message"));
                    enqueueSnackbar(t("validation_error_message"), {
                        variant: "error",
                    });
                } else {
                    setFormStatus(t("generic_error_message"));
                    enqueueSnackbar(t("generic_error_message"), {
                        variant: "error",
                    });
                }
                return;
            }

            if (!data.filtered) trackEvent("generate_lead", locale, {});
            form.reset();
            setTopic(null);
            setFieldErrors({});
            setFormStatus(t("success_message"));
            enqueueSnackbar(t("success_message"), {
                variant: "success",
            });

        } catch {
            trackEvent("contact_form_error", locale, { error_type: "unexpected_error" });
            setFormStatus(t("generic_error_message"));
            enqueueSnackbar(t("generic_error_message"), {
                variant: "error",
            });
        } finally {
            setIsSubmittingForm(false);
        }
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmittingForm) return;
        const form = e.currentTarget;
        const formData = new FormData(form);
        const errors = validateForm(formData);

        if (Object.keys(errors).length > 0) {
            trackEvent("contact_form_error", locale, { error_type: "client_validation" });
            setFieldErrors(errors);
            setFormStatus(t("validation_error_message"));
            const firstInvalidField = Object.keys(
                errors,
            )[0] as ContactField;
            const firstInvalidElement =
                form.elements.namedItem(
                    firstInvalidField,
                ) as HTMLElement | null;
            firstInvalidElement?.focus();
            return;
        }

        setFieldErrors({});
        void sendEmailHandler(form, formData);
    };

    return (
        <Box
            component="form"
            aria-labelledby={labelledBy}
            onSubmit={handleSubmit}
            noValidate
            sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: { xs: "28px", md: "36px" },
                minWidth: 0,
                // Spare height for the message field, which gives it up to the error lines: the panel stays still.
                minHeight: { md: 496 },
            }}
        >
            {/* Honeypot: hidden from people and assistive tech; bots that fill every field get filtered. */}
            <Box
                aria-hidden="true"
                sx={{
                    position: "absolute",
                    left: "-10000px",
                    width: "1px",
                    height: "1px",
                    overflow: "hidden",
                }}
            >
                <label htmlFor="contact-website">Website</label>
                <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    defaultValue=""
                />
            </Box>

            <Box component="fieldset" sx={{ minWidth: 0, m: 0, p: 0, border: 0 }}>
                <Box
                    component="legend"
                    sx={{ ...fieldLabelSx, p: 0, mb: "7px" }}
                >
                    {t("topic_label")}
                </Box>
                {/* The labels are 44px tall for touch, 10px more than the pills drawn in them. */}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: "0 8px", mb: "-5px" }}>
                    {contactTopicKeys.map((key) => (
                        <Box
                            key={key}
                            component="label"
                            onPointerDown={setFillOrigin}
                            sx={{ position: "relative", display: "inline-flex", alignItems: "center", minHeight: 44 }}
                        >
                            <Box
                                component="input"
                                type="radio"
                                name="topic"
                                value={key}
                                checked={topic === key}
                                onChange={() => setTopic(key)}
                                // The choice is optional, but a radio cannot be unchecked natively:
                                // clicking the chosen one, or pressing Space on it, clears it.
                                onClick={() => {
                                    if (topic === key) setTopic(null);
                                }}
                                onKeyUp={(e: KeyboardEvent) => {
                                    if (e.key !== " " || topic !== key) return;
                                    e.preventDefault();
                                    setTopic(null);
                                }}
                                sx={{
                                    position: "absolute",
                                    inset: 0,
                                    width: "100%",
                                    height: "100%",
                                    m: 0,
                                    opacity: 0,
                                    cursor: "pointer",
                                    scrollMarginTop: "130px",
                                    "&:checked + span": { borderColor: "#FFFFFF" },
                                    // Reaches the far corner from any point of the pill.
                                    "&:checked + span > span": {
                                        clipPath: "circle(142% at var(--fill-x, 50%) var(--fill-y, 50%))",
                                        transitionDuration: "520ms",
                                    },
                                    "@media (prefers-reduced-motion: no-preference)": {
                                        "&:active + span": { transform: "scale(0.95)" },
                                    },
                                    "&:focus-visible + span": { outline: "2px solid #FFFFFF", outlineOffset: 2 },
                                    "@media (hover: hover)": {
                                        "&:hover:not(:checked) + span": {
                                            backgroundColor: "rgba(255,255,255,.1)",
                                        },
                                    },
                                }}
                            />
                            <Box
                                component="span"
                                sx={{
                                    position: "relative",
                                    pointerEvents: "none",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    boxSizing: "border-box",
                                    minWidth: 44,
                                    minHeight: 34,
                                    px: "14px",
                                    border: "1px solid rgba(255,255,255,.26)",
                                    borderRadius: 999,
                                    fontSize: 14,
                                    fontWeight: 450,
                                    letterSpacing: "-0.008em",
                                    transition: "transform 200ms ease-out, background-color 200ms ease, border-color 300ms ease",
                                    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                                }}
                            >
                                {t(`topic_${key}`)}
                                {/* The chosen look, label included, so the text stays readable while it opens. */}
                                <Box
                                    component="span"
                                    aria-hidden="true"
                                    sx={{
                                        position: "absolute",
                                        inset: "-1px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: "inherit",
                                        backgroundColor: "#FFFFFF",
                                        color: colors.header,
                                        clipPath: "circle(0% at var(--fill-x, 50%) var(--fill-y, 50%))",
                                        transition: "clip-path 340ms cubic-bezier(.3,.6,.2,1)",
                                        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                                    }}
                                >
                                    {t(`topic_${key}`)}
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>

            <Box
                sx={{
                    display: "grid",
                    // Side by side only where the email placeholder still fits.
                    gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(auto-fit, minmax(190px, 1fr))" },
                    gap: { xs: "28px 24px", md: "36px 24px" },
                }}
            >
                <FormField
                    name="name"
                    label={t("name_label")}
                    placeholder={t("name_placeholder")}
                    autoComplete="name"
                    required
                    error={fieldErrors.name}
                    onChange={() => clearFieldError("name")}
                />
                <FormField
                    name="email"
                    label={t("email_label")}
                    placeholder={t("email_placeholder")}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    error={fieldErrors.email}
                    onChange={() => clearFieldError("email")}
                />
            </Box>
            <FormField
                name="message"
                label={t("message_label")}
                placeholder={t("message_placeholder")}
                required
                rows={3}
                error={fieldErrors.message}
                onChange={() => clearFieldError("message")}
            />
            <PillButton
                type="submit"
                loading={isSubmittingForm}
                sx={{
                    alignSelf: "flex-start",
                    fontSize: 15,
                    "&.Mui-focusVisible": { outlineColor: "#FFFFFF" },
                    "& .MuiButton-loadingIndicator": { color: "#FFFFFF" },
                }}
            >
                {t("send_message_button_text")}
            </PillButton>
            <Box component="p" role="status" aria-live="polite" aria-atomic="true" sx={visuallyHidden}>
                {formStatus}
            </Box>
        </Box>
    );
};

export default ContactForm;
