import React from "react";
import {FiDownload, FiExternalLink} from "react-icons/fi";
import Navbar from "../components/Navbar.jsx";

const ResumePage = () => {
    const resumeUrl = `${import.meta.env.BASE_URL}Henry_Locke_Public_Resume.pdf`;

    return (
        <div>
            <Navbar/>
            <div className="max-w-5xl mx-auto px-6 py-8">
                <h1 className="text-center text-3xl font-semibold mb-4">
                    My Resume
                </h1>

                <p className="text-center mb-6 opacity-70">
                    View or download my latest resume
                </p>

                {/* Resume buttons */}
                <div className="flex justify-center flex-wrap gap-4 mb-6">
                    <a
                        href={resumeUrl}
                        download="Henry_Locke_Resume.pdf"
                        className="btn bg-blue-400"
                    >
                        <FiDownload size={20}/>
                        Download Resume
                    </a>

                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                    >
                        <FiExternalLink size={18}/>
                        Open PDF
                    </a>
                </div>

                {/* Resume preview */}
                <div className="card bg-base-200 shadow-sm overflow-hidden">
                    <iframe
                        src={resumeUrl}
                        title="Henry Locke Resume"
                        className="w-full h-[1100px] border-0"
                    />
                </div>
            </div>
        </div>
    );
};

export default ResumePage;