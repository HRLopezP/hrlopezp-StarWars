import "../styles/pages/home.css"
import { Link } from 'react-router-dom';
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import "../styles/componentes/navbar.css"

export function Home() {

    const { store, dispatch } = useGlobalReducer()
    const favoritos = store.favoritos
    const FALLBACK_URL = 'https://media.istockphoto.com/id/484716110/es/vector/paisaje-urbano-futuro.jpg?s=2048x2048&w=is&k=20&c=QLAtppm6RSvrf4akUGxCdXT_8rQ01F7DjE9Uro20u24=';
    const FAILING_NAMES = [
        'CR90 corvette',
        'Star Destroyer',
        'Rebel transport'
    ];

    function ingresarFavoritos(datos) {
        const buscarDato = favoritos.find((item) => item._id === datos._id);

        if (!buscarDato) {
            dispatch({ type: "SET_FAVORITOS", payload: datos })
        } else {
            dispatch({ type: "DELETE_FAVORITO", payload: datos._id })
        }
    }


    const isFavorite = (item) => {
        return favoritos.some((fav) => fav._id === item._id);
    }

    return (
        <>
            <ul className="sin-estilo">
                <li className="nav-item dropdown m-0" >
                    <ul className="dropdown-menu sub-menu">
                        {
                            favoritos.map((item) => {
                                return (
                                    <li key={item._id} className="d-flex justify-content-between pe-3">
                                        <a className="dropdown-item text-white ps-0" href="#">{item.properties.name}</a>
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
                    <div className="col-12 col-md-10 sm-5">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Peoples</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.personajes_Star.map((item) => {
                                    const heartClass = isFavorite(item) ? "favorito-activo" : "favorito-inactivo";
                                    return (
                                        <div key={item._id} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                <img src={item.properties.image} className="card-img-top" alt={item.properties.name} />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.properties.name}</h5>
                                                    <p className="card-text m-0">Gender: {item.properties.gender}  </p>
                                                    <p className="card-text m-0">Hair Color: {item.properties.hair_color}</p>
                                                    <p className="card-text m-0">Eye color:{item.properties.eye_color} </p>
                                                    <Link to={`/personajes/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className={`fa-solid fa-heart ms-5 ${heartClass}`}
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
                    <div className="col-12 col-md-10 sm-5">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Planets</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.planetas_Star.map((item) => {
                                    const heartClass = isFavorite(item) ? "favorito-activo" : "favorito-inactivo";
                                    return (
                                        <div key={item._id} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                <img src={item.properties.image} className="card-img-top" alt={item.properties.name} />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.properties.name}</h5>
                                                    <p className="card-text m-0">Population: {item.properties.population}</p>
                                                    <p className="card-text m-0">Terrain: {item.properties.diameter}</p>
                                                    <Link to={`/planetas/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className={`fa-solid fa-heart ms-5 ${heartClass}`}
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
                    <div className="col-12 col-md-10 sm-5">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Vehicles</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.vehiculos_Star.map((item) => {
                                    const heartClass = isFavorite(item) ? "favorito-activo" : "favorito-inactivo";
                                    return (
                                        <div key={item._id} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                <img src={item.properties.image} className="card-img-top" alt={item.properties.name} />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.properties.name}</h5>
                                                    <p className="card-text m-0">Dimensions: {item.properties.length}</p>
                                                    <p className="card-text m-0">Crew: {item.properties.crew}</p>
                                                    <Link to={`/vehiculos/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className={`fa-solid fa-heart ms-5 ${heartClass}`}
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
                    <div className="col-12 col-md-10 sm-5">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Species</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.species_Star.map((item) => {
                                    const heartClass = isFavorite(item) ? "favorito-activo" : "favorito-inactivo";
                                    return (
                                        <div key={item._id} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                <img src={item.properties.image} className="card-img-top" alt={item.properties.name} />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.properties.name}</h5>
                                                    <p className="card-text m-0">Classification: {item.properties.classification}</p>
                                                    <p className="card-text m-0">Designation: {item.properties.designation}</p>
                                                    <Link to={`/especies/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className={`fa-solid fa-heart ms-5 ${heartClass}`}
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
                    <div className="col-12 col-md-10 sm-5">
                        <h3 className="mb-4 pb-3 bordergrueso border-dark ">Databank | Starships</h3>
                        <div className="d-flex overflow-x-auto mb-5">
                            {
                                store.starships_Star.map((item) => {
                                    const heartClass = isFavorite(item) ? "favorito-activo" : "favorito-inactivo";
                                    const imageUrl = FAILING_NAMES.includes(item.properties.name)
                                        ? FALLBACK_URL
                                        : item.properties.image;
                                    return (
                                        <div key={item._id} className="col-12 col-md-3 me-4">
                                            <div className="card border border-dark">
                                                 <img src={imageUrl} className="card-img-top" alt={item.properties.name} />
                                                <div className="card-body bg-dark text-white">
                                                    <h5>{item.properties.name}</h5>
                                                    <p className="card-text m-0">Model: {item.properties.model} </p>
                                                    <p className="card-text m-0">Starship class: {item.properties.starship_class}</p>
                                                    <p className="card-text m-0">Passengers: {item.properties.passengers}</p>
                                                    <Link to={`/naves-espaciales/${item.uid}`} className="btn btn-primary mt-2 me-3">Learn More</Link>
                                                    <i className={`fa-solid fa-heart ms-5 ${heartClass}`}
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