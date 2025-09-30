import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import "../styles/pages/personajes.css"

export function DetallesPersonajes() {

    const { store } = useGlobalReducer()
    const [person, setPerson] = useState(null)
    const { theid } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (store.personajes_Star.length > 0) {
            const personDetail = store.personajes_Star.find((item) => item.uid === theid);
            if (personDetail) {
                setPerson(personDetail);
            }
        }

    }, [store.personajes_Star, theid]);

    if (!person) {
        return (
            <>
                <h1>Personaje de Star Wars no encontrado</h1>
                <button className="btn btn-success" onClick={() => navigate(-1)}> Regresar</button>
            </>
        );
    }

    const properties = person.properties;
    return (
        <>
            {
                person ?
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
                                <p>A person within the Star Wars universe. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                                    Minima molestias deleniti nisi nihil voluptatibus optio et placeat hic. Exercitationem, voluptate
                                    aliquam necessitatibus temporibus eum velit ratione provident placeat quasi nostrum. Lorem ipsum
                                    dolor sit amet consectetur adipisicing elit.
                                </p>
                            </div>
                            <div className="col-2">
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 pt-3">
                                <h4>Gender:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.gender}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Birth year:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.birth_year}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Height:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.height}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Skin Color:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.skin_color}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Eye Color:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.eye_color}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Mass:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.mass}</p>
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




