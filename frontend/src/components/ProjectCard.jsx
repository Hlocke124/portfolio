import React from 'react';
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const ProjectCard = ({title, description, image, github, demo, technologies = []}) => {
    return (
        <div className="card bg-base-200 w-full shadow-sm">
            {image && (
                <figure className="px-4 pt-4">
                    <img
                        src={image}
                        alt={title}
                        className="rounded-lg w-full h-48 object-contain"
                    />
                </figure>
            )}

            <div className="card_body items-center text-center">
                <h2 className="card-title">{title}</h2>
                <p>{description}</p>

                <div className={"card-actions justify-center flex-wrap"}>
                    {technologies.map((tech) => (
                        <div
                            key={tech}
                            className={"badge badge-outline badge-accent"}
                        >
                            {tech}
                        </div>
                    ))}
                </div>

                <div className="card-actions justify-center mt-4">
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn bg-black text-white hover:bg-gray-800">
                            <FaGithub size={20} />
                            View Code
                        </a>
                    )}

                    {demo && (
                        <a
                            href={demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={"btn btn-outline"}
                        >
                            <FiExternalLink size={16} />
                            View Demo
                        </a>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProjectCard;