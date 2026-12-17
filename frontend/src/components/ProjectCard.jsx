import React, {useState} from 'react';
import {FaGithub} from "react-icons/fa";
import {FiExternalLink} from "react-icons/fi";

const ProjectCard = ({title, description, image, github, demo, technologies = []}) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="card bg-base-200 w-full h-full flex flex-col shadow-sm">
            {image && (
                <figure className="px-4 pt-4">
                    <img
                        src={image}
                        alt={title}
                        onClick={() => setIsOpen(true)}
                        className="rounded-lg w-full h-48 object-contain hover:scale-105"
                    />
                    {isOpen && (
                        <div
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 cursor-zoom-out">
                            <img
                                src={image}
                                alt={title}
                                className="max-h-[50vh] max-w-[50vw] rounded-lg shadow-2xl"
                            />
                        </div>
                    )}
                </figure>
            )}

            <div className="card_body flex flex-col flex-1 items-center text-center">
                <h2 className="card-title">{title}</h2>
                <p>{description}</p>
                <div className="mt-auto pt-4 w-full">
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

                <div className="card-actions justify-center mt-auto pt-4">
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn bg-black text-white hover:bg-gray-800">
                            <FaGithub size={20}/>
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
                            <FiExternalLink size={16}/>
                            View Demo
                        </a>
                    )}
                </div>
            </div>
            </div>
        </div>
    )
}

export default ProjectCard;