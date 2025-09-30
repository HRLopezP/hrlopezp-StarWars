import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import "../styles/pages/personajes.css"

export function DetallesVehiculos() {

    const { store } = useGlobalReducer()
    const [vehiculo, setVehiculo] = useState(null)
    const { idvehiculo } = useParams()
    const navigate = useNavigate()


    useEffect(() => {
        if (store.vehiculos_Star.length > 0) {
            const vehicleDetail = store.vehiculos_Star.find((item) => item.uid === idvehiculo);

            if (vehicleDetail) {
                setVehiculo(vehicleDetail);
            } 
        }
    }, [store.vehiculos_Star, idvehiculo]);

    if (!vehiculo) {
        return (
            <>
                <h1>Personaje de Star Wars no encontrado</h1>
                <button className="btn btn-success" onClick={() => navigate(-1)}> Regresar</button>
            </>
        );
    }

    const properties = vehiculo.properties;

    return (
        <>
            {
                vehiculo ?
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
                                <h4>Consumables:</h4>
                                <p className="fs-5 mb-4 pt-2"> {properties.consumables}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Cargo Capacity:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.cargo_capacity}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Passengers:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.passengers}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Length:</h4>
                                <p className="fs-5 mb-4 pt-2"> {properties.length}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Model:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.model}</p>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6 mt-5 border-start border-dark ps-3 pt-3">
                                <h4>Manufacturer:</h4>
                                <p className="fs-5 mb-4 pt-2">{properties.manufacturer}</p>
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