import React, {useState} from "react";
import { createPortal } from 'react-dom';

const PhotoCard = ({title, url, description, credit}) => {
    const imgUrl = `${import.meta.env.BASE_URL}${url}`;
    const [isOpen, setIsOpen] = useState(false)

    return (
        <ul>
            <div className="card bg-base-100 shadow-md w-80 hover:shadow-xl transition-shadow duration-300 sticky py-4 rounded-lg">
                {imgUrl && (
                    <figure>
                        {/* IMAGE */}
                        <img
                            src={imgUrl}
                            alt={title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-64 object-cover rounded-t-lg"
                            onClick={() => setIsOpen(true)}
                        />
                    </figure>
                )}

                <div className="card-body">
                    {/* DESCRIPTION */}
                    <p className="text-gray-300">{description}</p>
                    {/* CREDIT */}
                    <p className="text-gray-300">{credit}</p>
                </div>

                {isOpen && createPortal(
                    <div
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 cursor-zoom-out"
                    >
                        <img
                            src={imgUrl}
                            alt={title}
                            className="max-h-[70vh] max-w-[70vw] rounded-lg shadow-2xl"
                        />
                    </div>,
                    document.body
                )}
            </div>
        </ul>);
}

export default PhotoCard;