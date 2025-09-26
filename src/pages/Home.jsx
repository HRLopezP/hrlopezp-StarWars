import { useEffect, useState } from "react"
import "../styles/pages/home.css"
import React from "react"
import { Link } from 'react-router-dom'; 
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import "../styles/componentes/navbar.css"

const URL_base = "https://www.swapi.tech/api/"

export function Home() {

    const {store} = useGlobalReducer()
    const [favoritos, setFavoritos] = useState([])


    function ingresarFavoritos(datos) {
        const buscarDato = favoritos.find((item) => item.name === datos.name);
        if (!buscarDato) {
            setFavoritos([
                ...favoritos,
                datos
            ]);
        }
    }

    function deleteFavorito(data) {
        const nuevosFavoritos = favoritos.filter((item) => item.name !== data.name)
        setFavoritos(nuevosFavoritos)
    }

    
    return (
        <>
            <ul className="sin-estilo">
                <li className="nav-item dropdown m-0" >
                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        FAVORITOS {favoritos.length}
                    </a>
                    <ul className="dropdown-menu sub-menu">
                        {
                            favoritos.map((item) => {
                                return (
                                    <li key={item.name} className="d-flex justify-content-between pe-3">
                                        <a className="dropdown-item text-white ps-0" href="#">{item.name}</a>
                                        <i
                                            className="fa-solid fa-trash py-1"
                                            onClick={() => deleteFavorito(item)}>
                                        </i>
                                    </li>
                                )
                            })
                        }

                    </ul>
                </li>
            </ul>
            <div className="conatiner">
                <div className="row d-flex justify-content-center">
                    <div className="col-12 col-md-10">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Personajes</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.personajes_Star.map((item) => {
                                    return (

                                        <div key={item.name} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                <img src="https://lumiere-a.akamaihd.net/v1/images/andor-211-main-a_e2dfb24c.jpeg?region=253%2C42%2C1342%2C754" className="card-img-top" alt="..." />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.name}</h5>
                                                    <p className="card-text m-0">Gender: {item.uid}  </p>
                                                    <p className="card-text m-0">Hair Color: </p>
                                                    <p className="card-text m-0">Eye-color: </p>
                                                    <Link to={`/personajes/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className="fa-solid fa-heart ms-5"
                                                        onClick={() => ingresarFavoritos(item)}>
                                                    </i>
                                                </div>
                                            </div>
                                        </div>

                                    )
                                })
                            }
                        </div>
                    </div>

                    <div className="col-12 col-md-10">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Planetas</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.planetas_Star.map((item) => {
                                    return (
                                        <div key={item.name} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                <img src="https://lumiere-a.akamaihd.net/v1/images/databank_rodia_01_169_6f76b79d.jpeg?region=0%2C0%2C1560%2C878" className="card-img-top" alt="..." />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.name}</h5>
                                                    <p className="card-text m-0">Population: 20000000000</p>
                                                    <p className="card-text m-0">Terrain: varias cosas aquí</p>
                                                    <Link to={`/planetas/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className="fa-solid fa-heart ms-5"
                                                        onClick={() => ingresarFavoritos(item)}>
                                                    </i>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>



                    <div className="col-12 col-md-10">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Vehículos</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.vehiculos_Star.map((item) => {
                                    return (
                                        <div key={item.name} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                <img src="https://lumiere-a.akamaihd.net/v1/images/aa-9-coruscant-freighter_a856053d.jpeg?region=92%2C0%2C1181%2C665" className="card-img-top" alt="..." />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.name}</h5>
                                                    <p className="card-text m-0">Dimensions: Length: 6.9m</p>
                                                    <Link to={`/vehiculos/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className="fa-solid fa-heart ms-5"
                                                        onClick={() => ingresarFavoritos(item)}>
                                                    </i>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}