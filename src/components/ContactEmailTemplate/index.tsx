import React from "react";

interface ContactEmailTemplateType {
    name: string;
    email: string;
    message: string;
    /** Readable label of the chosen topic, if any. */
    topic?: string;
}

const ContactEmailTemplate: React.FC<ContactEmailTemplateType> = (props) => {
    const { email, message, name, topic } = props;

    return (
        <div>
            <h1>Email from {name}</h1>
            <h1>Contact email: {email}</h1>
            {topic && <p>Topic: {topic}</p>}
            <p>Message: {message}</p>
        </div>
    );
};

export default ContactEmailTemplate;
