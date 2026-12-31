import { Project } from "@/types/project.type";

const projects: Project[] = [
    {
        slug: "fitnlit",
        seoDescription: "Explore the Fit&Lit fitness and nutrition app: workout programs, meal tracking, body measurements and daily goals, built with React Native.",
        title: "Fit&Lit - Fitness and Nutrition App",
        name: "Fit&Lit",
        role: "Design and development from scratch",
        stack: ["React Native", "Expo", "TypeScript"],
        summary:
            "A fitness and nutrition app for following workout programs and tracking meals, body measurements and daily goals.",
        featuredImages: [
            {
                url: "/projects/fitnlit/fitlit-trio-overview.webp",
                alt: "Fit&Lit home, nutrition and exercise player screens",
            },
        ],
        tags: ["React Native", "iOS", "Android", "Custom Design"],
        paragraphs: [
            "Fit&Lit is a fitness and nutrition app that brings together workout programs, a meal plan, body measurements and daily goals. Users can buy a program, follow each exercise with a video and a rest timer, and check off meals to track their calories and macros.",
            "Counting calories takes one photo of the plate. Fit&Lit analyzes the picture and works out the meal's calories, carbs, fat, protein and fiber, while the nutrient labels appear over the photo and fly into their places in the form. Users glance at the values, adjust them if they like and log the meal in seconds.",
            "In the measurement history, weight is read on a scale dial and measurements such as waist on a tape measure; switching between them flattens the dial into the tape. The rest timer keeps running while the app is in the background, and a notification arrives when the rest is over. If the connection drops, water and step entries are never counted twice.",
            "I designed and developed Fit&Lit from the ground up with React Native, Expo and TypeScript, owning the complete UI/UX and the mobile implementation, including in-app purchases, push notifications and a bilingual interface.",
        ],
        assetRows: [
            {
                type: "VIDEO",
                video: {
                    url: "/projects/fitnlit/fitnlit-showcase.mp4",
                    poster: "/projects/fitnlit/fitnlit-showcase-poster.webp",
                    mobile: {
                        url: "/projects/fitnlit/fitnlit-showcase-mobile.mp4",
                        poster: "/projects/fitnlit/fitnlit-showcase-mobile-poster.webp",
                    },
                    label: "Fit&Lit walkthrough video: home screen, buying a program, a workout with its rest timer, nutrition tracking, calories from a photo, logging a body measurement and daily goals",
                    hasSound: true,
                    fullVideoId: "ZimFF7cSusk",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/fitnlit/fitlit-trio-overview.webp",
                    alt: "Fit&Lit home, nutrition and exercise player screens",
                },
            },
            {
                type: "CLIPS",
                clips: [
                    {
                        url: "/projects/fitnlit/fitlit-scale-to-tape.mp4",
                        poster: "/projects/fitnlit/fitlit-scale-to-tape-poster.webp",
                        label: "Fit&Lit: the scale dial turns into a measuring tape when switching from weight to waist",
                    },
                    {
                        url: "/projects/fitnlit/fitlit-meal-photo.mp4",
                        poster: "/projects/fitnlit/fitlit-meal-photo-poster.webp",
                        label: "Fit&Lit: estimating calories and macros from a meal photo",
                    },
                ],
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/fitnlit/fitlit-trio-workout.webp",
                    alt: "Fit&Lit program details, workout day and rest timer",
                },
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/fitnlit/fitlit-measurements.webp",
                        alt: "Fit&Lit measurements screen with a weight chart and body measurement cards",
                    },
                    {
                        url: "/projects/fitnlit/fitlit-progress-photos.webp",
                        alt: "Fit&Lit measurement entry with progress photos",
                    },
                ],
            },
            {
                type: "CLIPS",
                clips: [
                    {
                        url: "/projects/fitnlit/fitlit-onboarding-parallax.mp4",
                        poster: "/projects/fitnlit/fitlit-onboarding-parallax-poster.webp",
                        label: "Fit&Lit: six onboarding pages sliding in layers",
                    },
                    {
                        url: "/projects/fitnlit/fitlit-signup-success.mp4",
                        poster: "/projects/fitnlit/fitlit-signup-success-poster.webp",
                        label: "Fit&Lit: a badge draws itself and stars drift after sign-up",
                    },
                ],
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/fitnlit/fitlit-trio-goals.webp",
                    alt: "Fit&Lit goals, water goal and nutrition goal screens",
                },
            },
        ],
    },
    {
        slug: "jourlay",
        seoDescription: "Explore Jourlay, a multilingual villa rental and booking platform with 700+ listings, built with Next.js, Payload CMS, PostgreSQL and Redis.",
        title: "Jourlay - Villa Rental and Booking Platform",
        name: "Jourlay",
        role: "End-to-end design and development",
        highlight: "700+ listings",
        stack: ["Next.js", "Payload CMS", "PostgreSQL"],
        summary:
            "A multilingual villa rental platform for searching listings, checking availability and booking online with card or installment payments.",
        projectUrl: "https://www.jourlay.com",
        featuredImages: [
            {
                url: "/projects/jourlay/jourlay-home.webp",
                alt: "Jourlay home page with villa search",
            },
        ],
        tags: ["NextJS", "Payload CMS", "PostgreSQL", "Redis", "Website"],
        paragraphs: [
            "Jourlay is a multilingual accommodation and booking platform for villa holidays in Kaş, Kalkan and Fethiye. Visitors can search villas by location, dates and number of guests, filter by budget and services, and book online.",
            "I designed and built Jourlay end to end: a Next.js frontend and a custom Payload CMS backend with PostgreSQL and Redis, including dynamic pricing, availability management and reservation flows. The platform supports more than 700 listings.",
            "I also implemented the credit card and installment payment workflows, customer accounts and reservation lookup, a media pipeline on Cloudflare Images, and the containerized production infrastructure.",
        ],
        assetRows: [
            {
                type: "VIDEO",
                video: {
                    url: "/projects/jourlay/jourlay-showcase.mp4",
                    poster: "/projects/jourlay/jourlay-showcase-poster.webp",
                    label: "Jourlay walkthrough: villa search sorted by price, the Villa Nova page with its availability calendar and map, picking dates, the reservation form and the About page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-home.webp",
                    alt: "Jourlay home page with villa search",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-search.webp",
                    alt: "Jourlay accommodation search results with filters",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-villa.webp",
                    alt: "Jourlay villa detail page with photo gallery",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-villa-booking.webp",
                    alt: "Jourlay villa details with the booking panel and price summary",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-availability.webp",
                    alt: "Jourlay availability calendar with daily prices",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-reservation.webp",
                    alt: "Jourlay pre-reservation request with payment breakdown",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-about.webp",
                    alt: "Jourlay about page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-about-philosophy.webp",
                    alt: "Jourlay about page philosophy section",
                },
            },
        ],
    },
    {
        slug: "actio",
        seoDescription: "Explore the Actio event management app: React Native development with offline QR check-in, notifications, surveys, and event sharing.",
        title: "Actio - Event Management",
        name: "Actio",
        role: "End-to-end design and development",
        highlight: "Used at 100+ events",
        stack: ["React Native", "Expo", "SQLite"],
        summary:
            "An event app for joining events, getting reminders, and taking part in posts and surveys.",
        projectUrl: "https://actioevents.com",
        featuredImages: [
            {
                url: "/projects/actio/Actio Multiple.webp",
                alt: "Screens from the Actio app",
            },
        ],
        tags: [
            "React Native",
            "iOS",
            "Android",
            "Offline Support",
            "Push Notifications",
            "QR Code",
        ],
        paragraphs: [
            "Actio is an event management system for corporate events. Users can browse events, register and attend, with calendar integration, reminders and notifications.",
            "Users can share posts with photos, documents, and information during the event and engage with surveys and information forms before, during, and after the event. The system also allows for event check-ins via QR code, even in offline settings, and lets users follow their favorite organizers to stay updated on upcoming events.",
            "I designed and developed Actio end to end with React Native, Expo and TypeScript, including offline support with SQLite and monitoring and releases with Sentry and EAS. The app has been used at more than 100 events, including events with up to 4,000 attendees.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/actio/Actio Multiple.webp",
                    alt: "Screens from the Actio app",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/actio/Actio Infograph.webp",
                    alt: "Infographic introducing the Actio app",
                },
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/actio/Actio Home.webp",
                        alt: "Actio home screen",
                    },
                    {
                        url: "/projects/actio/Actio Event Details.webp",
                        alt: "Actio event details",
                    },
                ],
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/actio/Actio Onboarding 1.webp",
                        alt: "Actio welcome screen",
                    },
                    {
                        url: "/projects/actio/Actio Notifications.webp",
                        alt: "Actio notifications screen",
                    },
                ],
            },
        ],
    },
    {
        slug: "quartiers",
        seoDescription: "Explore the Quartiers smart facility management project: mobile IoT device control, energy tracking, smart locks, and access management.",
        title: "Quartiers - Smart Facility Management",
        name: "Quartiers",
        role: "End to end: app, backend and store releases",
        stack: ["React Native", "Expo", "Node.js"],
        summary:
            "A smart home and facility app for controlling devices, tracking energy use and requesting services.",
        featuredImages: [
            {
                url: "/projects/quartiers/Quartiers Multiple.webp",
                alt: "Screens from the Quartiers app",
            },
        ],
        tags: [
            "React Native",
            "iOS",
            "Android",
            "Custom Design",
            "Smart Devices",
            "Security and Locks",
        ],
        paragraphs: [
            "Quartiers is a smart facility management app for managing your home. You can report issues to facility management by opening tickets or uploading photos, and control your smart home devices by creating and scheduling scenarios. Scenarios can also be triggered by connected sensors.",
            "Track your monthly energy usage with detailed graphs and hire service providers like cleaners or hairstylists through the app. Manage your smart locks by granting temporary or permanent access and control multiple homes with ease, all from a single platform.",
            "I designed and developed Quartiers end to end: the React Native and Expo app, its Node.js microservices running in Docker, App Store and Google Play submissions, and over-the-air updates.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/quartiers/Quartiers Multiple.webp",
                    alt: "Screens from the Quartiers app",
                },
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/quartiers/Quartiers Login.webp",
                        alt: "Quartiers sign-in screen",
                    },
                    {
                        url: "/projects/quartiers/Quartiers Home.webp",
                        alt: "Quartiers home screen",
                    },
                ],
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/quartiers/Quartiers Home Control.webp",
                        alt: "Quartiers home control screen",
                    },
                    {
                        url: "/projects/quartiers/Quartiers Devices.webp",
                        alt: "Quartiers devices screen",
                    },
                ],
            },
        ],
    },
    {
        slug: "construction-surveillance",
        seoDescription: "Explore a construction surveillance system integrating Dahua and Instar cameras with OpenWeather data, recordings, and alarm tracking.",
        title: "Construction Area Surveillance System",
        name: "Construction Area Surveillance System",
        role: "End-to-end development and deployment",
        highlight: "50+ locations, 200 cameras",
        stack: ["React", "Node.js", "MongoDB"],
        summary:
            "A surveillance system for construction sites in Germany, with live monitoring and recorded footage from Dahua and Instar cameras, plus OpenWeather data. Built with SV Gebäudeautomation and connect2, both part of Thelen Holding.",
        projectUrl: "https://surveillance.svg-solutions.com",
        featuredImages: [
            {
                url: "/projects/construction-surveillance/Surveillance Home.webp",
                alt: "Construction surveillance system home screen",
            },
        ],
        tags: ["React", "NodeJS", "MongoDB", "Dahua", "Instar"],
        paragraphs: [
            "This project is a surveillance system that integrates Dahua and Instar cameras with OpenWeather data for construction sites in Germany. Developed in collaboration with SV Gebäudeautomation and connect2 under Thelen Holding, the system enhances security and operational efficiency. Users can add construction locations to view five-day weather forecasts and plan work conditions accordingly.",
            "The system stores daily weather snapshots, allowing monitoring of worker conditions and site status. The timeline feature enables viewing and downloading past camera footage, while location-based weather data can be exported in Excel format. Additionally, tickets generated from surveillance tower alarms can be tracked and downloaded, ensuring proper documentation of security incidents.",
            "I built and deployed the platform end to end. It is still in production at more than 50 locations with 200 cameras.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Home.webp",
                    alt: "Construction surveillance system home screen",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Weather.webp",
                    alt: "Weather view in the construction surveillance system",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Timeline.webp",
                    alt: "Timeline in the construction surveillance system",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Alert Tickets.webp",
                    alt: "Alert tickets in the construction surveillance system",
                },
            },
        ],
    },
    {
        slug: "building-deficiency-management",
        seoDescription: "Explore the PlanRadar and EVVA smart lock integration: building issue tracking, technician access permissions, and Stripe payment integration.",
        title: "Building Deficiency Management System",
        name: "Building Deficiency Management System",
        role: "Architecture, delivery and team lead",
        highlight: "3,000+ users, 300 locks",
        stack: ["React", "Node.js", "MongoDB"],
        summary:
            "A building issue reporting system that integrates EVVA’s smart locks, enabling real-time tracking of assigned tasks and controlled access for maintenance personnel.",
        projectUrl: "https://accessportal.svg-solutions.com",
        featuredImages: [
            {
                url: "/projects/building-deficiency-management/Plan Radar Login.webp",
                alt: "Building deficiency management sign-in screen",
            },
        ],
        tags: [
            "React",
            "NodeJS",
            "MongoDB",
            "EVVA",
            "Plan Radar",
            "Smart Locks",
        ],
        paragraphs: [
            "This system integrates PlanRadar’s building issue reporting platform with EVVA’s smart locks, allowing real-time tracking of issues and assigned personnel. Access permissions are dynamically granted based on a custom door configuration, ensuring only authorized technicians can enter designated areas. Once the issue is resolved, access is automatically revoked.",
            "Technicians can unlock doors using a phone or RFID chip, enhancing security and efficiency. Developed with SV Gebäudeautomation, EVVA GmbH, and PlanRadar, the system includes a Stripe-powered online payment integration for managing usage credits.",
            "This system is one of several access-management platforms I architected and delivered for SV Gebäudeautomation with React, Node.js, MongoDB and EVVA AirKey. Together they support more than 3,000 users and 300 connected locks. Across this work, I led teams of 3 to 10 people and handled server setup, deployment pipelines and production operations.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Login.webp",
                    alt: "Building deficiency management sign-in screen",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/plan radar and evva websites.webp",
                    alt: "PlanRadar and EVVA websites",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Superuser.webp",
                    alt: "Building deficiency management administrator screen",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Project Manager Cart.webp",
                    alt: "Project manager cart in the building deficiency management system",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Project Manager Checkout.webp",
                    alt: "Checkout in the building deficiency management system",
                },
            },
        ],
    },
    {
        slug: "zeynep-dikdus-website",
        seoDescription: "A custom Next.js website for psychotherapist Zeynep Dikdüş, featuring original illustrations, tailored interface design, and content management.",
        title: "Personal Website - Therapist Zeynep Dikdüş",
        name: "Zeynep Dikdüş",
        stack: ["Next.js", "CMS"],
        summary:
            "A personal website for psychotherapist Zeynep Dikdüş, designed around her own drawings and illustrations.",
        projectUrl: "https://zeynepdikdus.com",
        featuredImages: [
            {
                url: "/projects/zeynep-dikdus-website/Zeynep Website Home.webp",
                alt: "Zeynep Dikdüş website home page",
            },
        ],
        tags: ["NextJS", "Website", "Custom Design"],
        paragraphs: [
            "A personal website of Psychotherapist Zeynep Dikdüş. Specifically designed for her, with her own drawings and illustrations. A small CMS system supports the data, so that it can be changed and edited easily.",
            "Built with Next.js, the site is designed to maximize visibility through effective SEO optimization.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Home.webp",
                    alt: "Zeynep Dikdüş website home page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website About.webp",
                    alt: "Zeynep Dikdüş website about page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Psychotherapy.webp",
                    alt: "Zeynep Dikdüş website psychotherapy page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Gallery.webp",
                    alt: "Zeynep Dikdüş website gallery",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Contents.webp",
                    alt: "Zeynep Dikdüş website content page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Contact.webp",
                    alt: "Zeynep Dikdüş website contact page",
                },
            },
        ],
    },
    {
        slug: "atolye-ankara-website",
        seoDescription: "Explore the Atölye Ankara corporate website built with Gatsby and Strapi, supporting content management, workshop requests, and event participation.",
        title: "Corporate Website - Atölye Ankara",
        name: "Atölye Ankara",
        role: "Design and development",
        stack: ["Gatsby", "Strapi"],
        summary:
            "A CMS website for Atölye Ankara, a project supported by the Ankara Development Agency that gives young people free access to FabLab services and advanced technology training to improve their employability.",
        featuredImages: [
            {
                url: "/projects/atolye-ankara/atolye-ankara-home.webp",
                alt: "Atölye Ankara website home page",
            },
        ],
        tags: ["Gatsby", "Strapi", "CMS System"],
        paragraphs: [
            "The “Atölye Ankara” project, supported by the Ankara Development Agency, aims to empower young individuals by providing advanced technology education and free access to FabLab services. This initiative allows the people of Ankara to transform their ideas into prototypes, fostering innovation and creativity within the community.",
            "I designed and developed the website with Gatsby and Strapi. Visitors can submit workshop requests and sign up for events.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/atolye-ankara/atolye-ankara-home.webp",
                    alt: "Atölye Ankara website home page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/atolye-ankara/atolye-ankara-information.webp",
                    alt: "Atölye Ankara website information page",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/atolye-ankara/atolye-ankara-events.webp",
                    alt: "Atölye Ankara website events page",
                },
            },
        ],
    },
];

export default projects;
