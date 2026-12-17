import React from "react";
import Navbar from "../components/Navbar.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import scamazonImage from "../assets/Scamazon.png";
import qaImage from "../assets/QA_Photo.png";
import timecodeImage from "../assets/Timecode_Photo.png";

const ProjectPage = () => {
    return (
        <div>
            <Navbar/>
            <div className="max-w-7xl mx-auto px-6 py-8">
                <h1 className="text-center text-3xl font-semibold mb-8">
                    My Projects
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ProjectCard
                        title="Scamazon"
                        description="A full-stack e-commerce web application built with React, Node.js, Express, and MongoDB. It features user authentication, product listings,
                        shopping cart functionality, and payment integration"
                        image={scamazonImage}
                        github="https://github.com/Runtime-Rebelss/Runtime-Rebels-Project-1"
                        demo="https://runtime-rebelss.github.io/Runtime-Rebels-Project-1/"
                        technologies={["Java", "React", "Spring Boot", "MongoDB"]}
                    />

                    <ProjectCard
                        title="QA Reporting & Database Automation"
                        description="Python command-line tool that automates QA data ingestion, MongoDB queries, bug filtering, and report generation"
                        image={qaImage}
                        github="https://github.com/Hlocke124/qa-reporting-automation"
                        technologies={[
                            "Python",
                            "MongoDB",
                            "Pandas",
                            "Argparse"
                        ]}
                    />

                    <ProjectCard
                        title="Media Frame & Timecode Automation"
                        description="Automates frame matching, filesystem mapping, timecode extraction, and media preview distribution"
                        image={timecodeImage}
                        github="https://github.com/Hlocke124/timecode-automation"
                        technologies={[
                            "Python",
                            "MongoDB",
                            "FFmpeg",
                            "Vimeo API"
                        ]}
                    />

                    <ProjectCard
                        title="VFX & Video Processing Automation"
                        description="Automates video rendering, metadata extraction, watermarking, and thumbnail generation"
                        image={""}
                        github="https://github.com/Hlocke124/video-processing-automation"
                        technologies={[
                            "Python",
                            "FFmpeg",
                            "Argparse",
                            "Blender"
                        ]}
                    />

                    <ProjectCard
                        title="Athlete Coaching Dashboard"
                        description="Full-stack athlete monitoring application featuring health metrics and an AI-powered coaching card"
                        image={""}
                        github=""
                        technologies={[
                            "React",
                            "Node.js",
                            "Express.js",
                            "Firebase"
                        ]}
                    />

                </div>




            </div>
        </div>
    );
}

export default ProjectPage;