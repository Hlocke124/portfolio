import React, {useEffect, useState} from 'react';
import Navbar from "../components/Navbar.jsx";
import AvatarCard from "../components/AvatarCard.jsx";

const AboutMePage = () => {
    const [devs, setDevs] = useState([]);

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}avatar.json`)
            .then((response) => response.json())
            .then((data) => setDevs(data))
            .catch((error) => console.error("Error fetching team data:", error));
    }, []);

    return (
        <div>
            <Navbar/>
            <div className="container mx-auto px-4 py-8 p-5 max-w">
                <div className="item-center flex justify-center mt-6">
                    {devs.map((dev) => (
                        <AvatarCard key={dev.id} avatar={dev.avatar} name={dev.name} github={dev.github} linkedin={dev.linkedin}/>
                    ))}
                </div>
                <div className="divider"></div>
                <div className="space-y-4 item-center justify-center leading-relaxed">
                    <p>
                        Hi, I'm Henry! I'm a Computer Science
                        undergraduate at California State University,
                        Northridge, expecting to graduate in May 2027.
                    </p>
                    <p>
                        I enjoy solving technical problems and building
                        software that addresses real-world challenges.
                        My experience includes full-stack development,
                        backend engineering, machine learning,
                        database management, and software automation.
                    </p>
                    <p>
                        During my undergraduate research internship
                        at CSUN, I worked on energy-efficient workload
                        scheduling in cloud data centers, which led
                        to co-authoring an IEEE research publication.
                        I've also developed projects ranging from an
                        AI-integrated athlete coaching dashboard to
                        e-commerce platforms and multimedia
                        automation tools.
                    </p>
                    <p>
                        Outside of programming, I enjoy working with
                        computer hardware, RC cars, drawing, and
                        playing video games.
                    </p>
                    <p>
                        I'm currently seeking entry-level software
                        engineering and new graduate opportunities
                        where I can contribute to meaningful projects
                        and continue growing as a developer.
                    </p>
                </div>
            </div>
        </div>
    );
}


export default AboutMePage;