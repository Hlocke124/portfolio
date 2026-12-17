import {FiExternalLink} from "react-icons/fi";
import Navbar from "../components/Navbar.jsx";
import React, {useEffect} from "react";
import PhotoCard from "../components/PhotoCard.jsx";

const ResearchPage = () => {
    const [presentationPhotos, setPresentationPhotos] = React.useState([]);

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}presentationPhotos.json`)
            .then((response) => response.json())
            .then((data) => setPresentationPhotos(data))
            .catch((error) => console.error("Error fetching photos data:", error));
    }, []);

    return (
        <div>
            <Navbar/>
            <div className="max-w-5xl mx-auto px-6 py-8">
                <h1 className="text-center text-3xl font-semibold mb-8">
                    Research & Publications
                </h1>

                <div className="card bg-base-200 shadow-sm">
                    <div className="card-body">
                        <div className="flex items-center gap-3">

                            <h2 className="card-title">
                                Energy-Efficient Workload Scheduling
                                for Data Centers
                            </h2>
                        </div>

                        <p className="text-sm opacity-70">
                            IEEE Publication | Co-author | 2026
                        </p>

                        <p>
                            Research investigating machine learning
                            approaches to improve energy-efficient
                            workload scheduling in cloud data centers
                        </p>

                        <h3 className="font-semibold">
                            My Contributions
                        </h3>

                        <ul className="list-disc pl-5">
                            <li>
                                Developed machine learning algorithms
                                using Java
                            </li>
                            <li>
                                Simulated data center environments
                                using CloudSim Plus
                            </li>
                            <li>
                                Developed Python scripts for data
                                analysis and visualization
                            </li>
                            <li>
                                Co-authored the research paper and
                                presented research findings
                            </li>
                        </ul>

                        <div className="card-actions flex-wrap mt-2">
                            {["Java", "Python", "Machine Learning",
                                "CloudSim Plus"].map((tech) => (
                                <div
                                    key={tech}
                                    className="badge badge-outline badge-accent"
                                >
                                    {tech}
                                </div>
                            ))}
                        </div>

                        <div className="card-actions mt-4">
                            <a
                                href="https://ieeexplore.ieee.org/document/11366451"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn bg-blue-400"
                            >
                                <FiExternalLink size={18}/>
                                View IEEE Publication
                            </a>
                        </div>
                        <div>
                        </div>
                    </div>
                </div>
                {/* Research Symposium Gallery */}
                <section className="mt-12">
                    <h2 className="text-2xl font-semibold text-center mb-2">
                        2025 SfS2 Undergraduate Research Symposium
                    </h2>

                    <p className="text-center opacity-70 mb-6">
                        California State University, Northridge
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-6">
                        {presentationPhotos.map((photo) => (
                            <PhotoCard
                                key={photo.id}
                                title={photo.title}
                                url={photo.url}
                                description={photo.description}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ResearchPage;