import ImageFooter from "./ImageFooter";
import PlainFooter from "./PlainFooter";

interface FooterProps {
    /** `plain` is the one-line footer of the home and projects pages; the other pages still use the artwork. */
    variant?: "image" | "plain";
}

const Footer = ({ variant = "image" }: FooterProps) =>
    variant === "plain" ? <PlainFooter /> : <ImageFooter />;

export default Footer;
