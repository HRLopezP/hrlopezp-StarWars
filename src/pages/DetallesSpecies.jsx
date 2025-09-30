import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import "../styles/pages/personajes.css"

export function DetallesSpecies() {

    const { store } = useGlobalReducer()
    const [specie, setSpecie] = useState(null)
    const { idSpecie } = useParams()
    const navigate = useNavigate()


    useEffect(() => {
        if (store.species_Star.length > 0) {
            const specieDetail = store.species_Star.find((item) => item.uid === idSpecie);

            if (specieDetail) {
                setSpecie(specieDetail);
            } 
        }
    }, [store.species_Star, idSpecie]);


    if (!specie) {
        return (
            <>
                <h1>Personaje de Star Wars no encontrado</h1>
                <button className="btn btn-success" onClick={() => navigate(-1)}> Regresar</button>
            </>
        );
    }

    const properties = specie.properties;

    return (
        <>
            {
                specie ?
                    <div className="container mb-5">
                        <button className="btn btn-dark" onClick={() => navigate(-1)}> Regresar</button>
                        <div className="row d-flex justify-content-center">
                            <div className="col-6 p-0 mt-4 ">
                                <img className="imagen-carta rounded-start" src={properties.image} alt={properties.name} />
                            </div>
                            <div className="col-6 bg-dark mt-4 rounded-end pt-4 px-4">
                                <h4>{properties.name}</h4>
                                <p>A vehicle. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                                    Minima molestias deleniti nisi nihil voluptatibus optio et placeat hic. Exercitationem, voluptate
                                    aliquam necessitatibus temporibus eum velit ratione provident placeat quasi nostrum. Lorem ipsum
                                    dolor sit amet consectetur adipisicing elit. Itaque voluptas quo molestias dignissimos magnam.
                                    Vero nemo sint facere voluptatibus earum, perferendis odio consectetur eveniet culpa. Vitae totam e
                                    xcepturi repellat quos?
                                </p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 pt-3">
                                <h4>Classification:</h4>
                                <p className="fs-5 mb-4 pt-2"> {properties.classification}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Designation:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.designation}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Eye Colors:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.eye_colors}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Skin Colors:</h4>
                                <p className="fs-5 mb-4 pt-2"> {properties.skin_colors}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Language:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.language}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Average Lifespan:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.average_lifespan}</p>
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