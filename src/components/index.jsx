import { useEffect, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs';
import './style.css';


export default function ImagesSlider({ url, limit = 5, page = 1 }) {
    const [images, setimages] = useState([]);
    const [currentSlider, setCurrentSlider] = useState(0);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
 
    async function fetchimages(getUrl) {
        try {
            const response = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
            const data = await response.json();

            if (data) {
                setLoading(true);
                setimages(data);
            }
        } catch (error) {
            console.log(error.message);
            setError(error);
        }
        setLoading(false);
    }

    useEffect(() => {
        if (url !== "") fetchimages(url);
    }, [url]);

    console.log(images);
 


    if (loading) {
        return <div>Please wait while its loading</div>;
    }
    if (error) {
        return <div>Error Occured: {error}</div>;
    }

    function handlePrev() {
        setCurrentSlider(currentSlider === 0 ? images.length - 1 : currentSlider - 1);
    }

    function handleNext() {
        setCurrentSlider(currentSlider === images.length - 1 ? 0 : currentSlider + 1);
    }

    return (
        <div className="container">
            <BsArrowLeftCircleFill onClick={handlePrev} className="arrow arrow-left" />
            {
                images && images.length ?
                images.map((image, index) =>
                   <img
                            key={image.id}
                            src={image.download_url}
                            alt={image.download_url}
                            className={
                                currentSlider === index ?
                                    "current-image" : "current-image  hide-image"
                            }
                        />
                        
                       
                    )
                    : null
            }

            <BsArrowRightCircleFill onClick={handleNext} className="arrow arrow-right" />
            <span className="circle-indicators">
                {
                    //here map((image,index))
                    //"_" means ignore image or we are not ussing the image 
                    images && images.length ?
                        images.map((_, index) => <button
                            key={index}
                            className={
                                currentSlider === index ? "current-indicator" : "current-indicator inactive-indicator"
                            }
                            onClick={() => setCurrentSlider(index)}
                        ></button>)
                        : null
                }
            </span>
        </div>
    );
};