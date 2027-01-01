/**
 * What a visitor can say they want to build. The form shows `contact_form.topic_<key>`; these
 * English labels are for the email, which only the site owner reads.
 */
export const contactTopics = {
    website: "Website",
    mobile: "Mobile app",
    integration: "Integration",
    ai: "AI",
    unsure: "Not sure yet",
} as const;

export type ContactTopic = keyof typeof contactTopics;

export const contactTopicKeys = Object.keys(contactTopics) as ContactTopic[];
