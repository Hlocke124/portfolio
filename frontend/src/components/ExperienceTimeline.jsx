import React from "react";
import { FiExternalLink } from "react-icons/fi";

const ExperienceTimeline = ({ experiences = [] }) => {
    return (
        <ul className="timeline timeline-snap-icon timeline-compact timeline-vertical py-8 w-full">

            {experiences.map((experience, index) => (
                <li key={experience.id}>

                    {index > 0 && <hr />}

                    <div className="timeline-middle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-5 w-5 text-accent"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>

                    <div className="timeline-end mb-8 ml-4 w-full text-left">

                        <div className="card bg-base-200 shadow-sm">
                            <div className="card-body">

                                <time className="text-sm font-mono opacity-70">
                                    {experience.date}
                                </time>

                                <h2 className="card-title">
                                    {experience.title}
                                </h2>

                                <h3 className="text-accent font-medium">
                                    {experience.company}
                                </h3>

                                <p className="leading-relaxed">
                                    {experience.description}
                                </p>

                                <div className="card-actions justify-start flex-wrap mt-2">
                                    {experience.technologies?.map((tech) => (
                                        <div
                                            key={tech}
                                            className="badge badge-outline badge-accent"
                                        >
                                            {tech}
                                        </div>
                                    ))}
                                </div>

                                {experience.publication && (
                                    <div className="card-actions mt-3">
                                        <a
                                            href={experience.publication}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-outline btn-sm"
                                        >
                                            <FiExternalLink size={16} />
                                            View Publication
                                        </a>
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>

                    {index < experiences.length - 1 && <hr />}

                </li>
            ))}

        </ul>
    );
};

export default ExperienceTimeline;