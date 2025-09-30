import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import "../styles/pages/personajes.css"

export function DetallesStarships() {

    const { store } = useGlobalReducer()
    const [starship, SetStarship] = useState(null)
    const { idShip } = useParams()
    const navigate = useNavigate()

    const FALLBACK_URL = 'https://media.istockphoto.com/id/484716110/es/vector/paisaje-urbano-futuro.jpg?s=2048x2048&w=is&k=20&c=QLAtppm6RSvrf4akUGxCdXT_8rQ01F7DjE9Uro20u24=';

    const [currentImageSrc, setCurrentImageSrc] = useState(null);

    useEffect(() => {
        if (store.starships_Star.length > 0) {
            const starshipDetail = store.starships_Star.find((item) => item.uid === idShip);

            if (starshipDetail) {
                SetStarship(starshipDetail);
                setCurrentImageSrc(starshipDetail.properties.image);
            } 
        }
    }, [store.starships_Star, idShip]);


    const handleImageError = () => {
        if (currentImageSrc !== FALLBACK_URL) {
            setCurrentImageSrc(FALLBACK_URL);
        }
    };

    if (!starship) {
        return (
            <>
                <h1>Personaje de Star Wars no encontrado</h1>
                <button className="btn btn-success" onClick={() => navigate(-1)}> Regresar</button>
            </>
        );
    }

    const properties = starship.properties;
    const finalImageSrc = currentImageSrc || properties.image;

    return (
        <>
            {
                starship ?
                    <div className="container mb-5">
                        <button className="btn btn-dark" onClick={() => navigate(-1)}> Regresar</button>
                        <div className="row d-flex justify-content-center">
                            <div className="col-2">
                            </div>
                            <div className="col-4 p-0 mt-4 ">
                                <img className="imagen-carta rounded-start" src={finalImageSrc}  alt={properties.name}
                                    onError={handleImageError}
                                />
                            </div>
                            <div className="col-4 bg-dark mt-4 rounded-end pt-4 px-4">
                                <h4>{properties.name}</h4>
                                <p>A person within the Star Wars universe. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                                    Minima molestias deleniti nisi nihil voluptatibus optio et placeat hic. Exercitationem, voluptate
                                    aliquam necessitatibus temporibus eum velit ratione provident placeat quasi nostrum. Lorem ipsum
                                    dolor sit amet consectetur adipisicing elit.
                                </p>
                            </div>
                            <div className="col-2">
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 pt-3">
                                <h4>Passengers:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.passengers}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Model:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.model}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Length:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.length}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Crew:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.crew}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Starship class:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.starship_class}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Cargo capacity:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.cargo_capacity}</p>
                            </div>
                        </div>

                    </div>
                    :
                    <>
                        <h1>Star Wars no encontrado</h1>
                        <button className="btn btn-success" onClick={() => navigate(-1)}> Regresar</button>
                    </>
            }
        </>
    )

}




