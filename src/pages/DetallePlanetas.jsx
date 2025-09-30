import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import "../styles/pages/personajes.css"

export function DetallesPanetas() {

    const { store } = useGlobalReducer()
    const [planeta, setPlaneta] = useState(null)
    const { idPlanet } = useParams()
    const navigate = useNavigate()


    useEffect(() => {
        if (store.planetas_Star.length > 0) {
            const planetDetail = store.planetas_Star.find((item) => item.uid === idPlanet);
           
            if (planetDetail) {
                setPlaneta(planetDetail);
            } 
        }
    }, [store.planetas_Star, idPlanet]);

    if (!planeta) {
        return (
            <>
                <h1>Personaje de Star Wars no encontrado</h1>
                <button className="btn btn-success" onClick={() => navigate(-1)}> Regresar</button>
            </>
        );
    }

    const properties = planeta.properties;

    return (
        <>
            {
                planeta ?
                    <div className="container mb-5">
                        <button className="btn btn-dark" onClick={() => navigate(-1)}> Regresar</button>
                        <div className="row d-flex justify-content-center">
                            <div className="col-2">
                            </div>
                            <div className="col-4 p-0 mt-4 ">
                                <img className="imagen-carta rounded-start" src={properties.image} alt={properties.name} />
                            </div>
                            <div className="col-4 bg-dark mt-4 rounded-end pt-4 px-4">
                                <h4>{properties.name}</h4>
                                <p>A planet. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                                    Minima molestias deleniti nisi nihil voluptatibus optio et placeat hic. Exercitationem, voluptate
                                    aliquam necessitatibus temporibus eum velit ratione provident placeat quasi nostrum. Lorem ipsum
                                    dolor sit amet consectetur adipisicing elit. Itaque voluptas quo molestias dignissimos magnam.
                                    Vero nemo sint facere voluptatibus earum, perferendis odio consectetur eveniet culpa. Vitae totam e
                                    xcepturi repellat quos?
                                </p>
                            </div>
                            <div className="col-2">
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 pt-3">
                                <h4>Climate:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.climate}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Population:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.population}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Orbital Period:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.orbital_period}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Rotation Period:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.rotation_period}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Diameter:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.diameter}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Terrain:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.terrain}</p>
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