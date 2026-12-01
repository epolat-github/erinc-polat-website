"use client";

import {
    Box,
    Button,
    ButtonBase,
    Container,
    Grid2,
    Link as MuiLink,
    Stack,
    Typography,
} from "@mui/material";
import { semanticColors } from "@/utils/colors";
import FormField from "@/components/FormField";
import React, { forwardRef, useEffect, useRef, useState } from "react";

import InstagramIcon from "@mui/icons-material/Instagram";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

import spacing from "@/utils/spacing";
import Image from "next/image";
import { sendEmail } from "../../../app/actions/sendEmail";
import { motion } from "framer-motion";
import { useSnackbar } from "notistack";
import { trackEvent } from "@/utils/analytics";
import { useLocale, useTranslations } from "next-intl";
import { oswald } from "@/utils/fonts";

type ContactField = "name" | "email" | "message";
type FieldErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_DATA = [
    {
        textTranslationKey: "resume_text",
        url: "/erinc-polat-resume.pdf",
        icon: (
            <InsertDriveFileRoundedIcon
                fontSize="small"
                sx={{
                    color: semanticColors.textPrimary,
                }}
            />
        ),
    },
    {
        textTranslationKey: "linkedin_text",
        url: "https://www.linkedin.com/in/erinç-polat-4bb7bb192",
        icon: (
            <Image
                src="/icons/linkedin.svg"
                alt=""
                width={22}
                height={20}
            />
        ),
    },
    {
        textTranslationKey: "instagram_text",
        url: "https://www.instagram.com/erincpolat",
        icon: (
            <InstagramIcon
                fontSize="small"
                sx={{
                    color: semanticColors.textPrimary,
                }}
            />
        ),
    },
    {
        textTranslationKey: "github_text",
        url: "https://github.com/epolat-github",
        icon: (
            <Image
                src="/icons/github.svg"
                alt=""
                width={22}
                height={20}
            />
        ),
    },
] as const;

interface ContactListRowType {
    text: string;
    Icon: React.ReactNode;
    href: string;
}

const ContactListRow: React.FC<ContactListRowType> = (props) => {
    const { text, Icon, href } = props;

    return (
        <Stack direction="row">
            <ButtonBase component="a" href={href} target="_blank" rel="noopener noreferrer">
                <Stack
                    sx={{
                        bgcolor: semanticColors.surface,
                        borderRadius: "50%",
                        justifyContent: "center",
                        alignItems: "center",
                        width: 40,
                        height: 40,
                    }}
                >
                    {Icon}
                </Stack>
                <Typography
                    color={semanticColors.textPrimary}
                    sx={{
                        marginLeft: spacing.tiny,
                    }}
                >
                    {text}
                </Typography>
            </ButtonBase>
        </Stack>
    );
};

const ContactForm = forwardRef<HTMLDivElement>((props, ref) => {
    const locale = useLocale();
    const t = useTranslations("contact_form");
    const { enqueueSnackbar } = useSnackbar();
    const [isSubmittingForm, setIsSubmittingForm] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [formStatus, setFormStatus] = useState("");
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

    return (
        <Box
            component={motion.div}
            ref={ref}
            sx={{
                backgroundColor: semanticColors.background,
                zIndex: 1,
                position: "relative",
                paddingY: spacing.medium,
            }}
        >
            <Container
                component={Stack}
                maxWidth="lg"
                sx={{
                    backgroundColor: semanticColors.background,
                }}
                spacing={spacing.big}
                direction={{ xs: "column", sm: "row" }}
            >
                {/* contact form */}
                <Stack
                    flex={1}
                    spacing={{
                        xs: spacing.tiny,
                        sm: spacing.medium,
                    }}
                >
                    <Typography
                        data-analytics-section="contact"
                        variant="h4"
                        component="h3"
                        fontWeight="bold"
                        color={semanticColors.textPrimary}
                        sx={{
                            fontFamily: oswald.style.fontFamily,
                        }}
                    >
                        {t("form_title")}
                    </Typography>

                    <Stack
                        component="form"
                        onSubmit={(e) => {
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
                        }}
                        noValidate
                        sx={{
                            width: "100%",
                        }}
                        spacing={spacing.tiny}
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
                        <FormField
                            name="name"
                            label={t("name_label")}
                            placeholder={t("name_placeholder")}
                            autoComplete="name"
                            required
                            error={fieldErrors.name}
                            onChange={() => clearFieldError("name")}
                            icon={<PersonOutlinedIcon />}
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
                            icon={<EmailOutlinedIcon />}
                        />
                        <FormField
                            name="message"
                            label={t("message_label")}
                            placeholder={t("message_placeholder")}
                            required
                            multiline
                            rows={5}
                            error={fieldErrors.message}
                            onChange={() => clearFieldError("message")}
                        />
                        <Button
                            loading={isSubmittingForm}
                            type="submit"
                            variant="contained"
                            disableElevation
                            sx={{
                                height: 45,
                                borderRadius: "12px",
                            }}
                            color="primary"
                        >
                            {t("send_message_button_text")}
                        </Button>
                        <Typography
                            component="p"
                            role="status"
                            aria-live="polite"
                            aria-atomic="true"
                            sx={{
                                position: "absolute",
                                width: "1px",
                                height: "1px",
                                padding: 0,
                                margin: "-1px",
                                overflow: "hidden",
                                clip: "rect(0, 0, 0, 0)",
                                whiteSpace: "nowrap",
                                border: 0,
                            }}
                        >
                            {formStatus}
                        </Typography>
                    </Stack>
                </Stack>

                {/* contact info */}
                <Stack
                    flex={1}
                    spacing={{
                        xs: spacing.tiny,
                        sm: spacing.medium,
                    }}
                >
                    <Typography
                        variant="h4"
                        component="h3"
                        fontWeight="bold"
                        color={semanticColors.textPrimary}
                        sx={{
                            fontFamily: oswald.style.fontFamily,
                        }}
                    >
                        {t("contact_info_title")}
                    </Typography>

                    <Stack spacing={spacing.small}>
                        <Stack>
                            <Typography fontWeight="bold">
                                {t("contact_info_subtitle")}
                            </Typography>
                            <MuiLink
                                href="mailto:erinc.polat@gmail.com"
                                data-analytics-event="contact_cta_click"
                                data-analytics-location="contact_email"
                                sx={{
                                    alignSelf: "flex-start",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    minHeight: 44,
                                    color: semanticColors.textPrimary,
                                    overflowWrap: "anywhere",
                                    textDecorationColor: "currentColor",
                                    textUnderlineOffset: "3px",
                                }}
                            >
                                erinc.polat@gmail.com
                            </MuiLink>
                        </Stack>

                        <Grid2 container rowSpacing={spacing.tiny}>
                            {CONTACT_DATA.map((contactData, index) => (
                                <Grid2 key={`contact-data-${index}`} size={12}>
                                    <ContactListRow
                                        text={t(contactData.textTranslationKey)}
                                        href={contactData.url}
                                        Icon={contactData.icon}
                                    />
                                </Grid2>
                            ))}
                        </Grid2>
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
});

export default ContactForm;
