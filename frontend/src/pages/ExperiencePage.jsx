import React from "react";
import Navbar from "../components/Navbar.jsx";
import ExperienceTimeline from "../components/ExperienceTimeline.jsx";

const ExperiencePage = () => {

    const experiences = [
        {
            id: 1,
            title: "Undergraduate Research Intern",
            company: "CSUN SfS2 Research Internship",
            date: "June 2025 — September 2025",
            description:
                "Developed machine learning algorithms for energy-efficient workload scheduling in cloud data centers. Implemented resource utilization logging, developed Python scripts for data visualization, and co-authored an IEEE research publication",
            technologies: [
                "Java",
                "Python",
                "CloudSim Plus",
                "Machine Learning"
            ],
            publication: "https://ieeexplore.ieee.org/document/11366451"
        },
        {
            id: 2,
            title: "Lead Programmer",
            company: "CSUN VEX Robotics Club",
            date: "September 2024 — Present",
            description:
                "Developed autonomous routines and driver-control programs for VEX robots using C++. Assisted new members in learning robotics programming using the PROS development environment",
            technologies: [
                "C++",
                "PROS",
                "Robotics"
            ]
        },
        {
            id: 3,
            title: "Cashier / Stocker",
            company: "Mitsuwa Marketplace",
            date: "February 2026 — Present",
            description:
                "Support daily retail operations, inventory management, and customer service while pursuing my computer science degree",
            technologies: []
        }
    ];

    return (
        <div>
            <Navbar />

            <div className="max-w-4xl mx-auto px-6 py-8">

                <h1 className="text-center text-3xl font-semibold mb-6">
                    Experience
                </h1>

                <ExperienceTimeline experiences={experiences} />

            </div>
        </div>
    );
};

export default ExperiencePage;