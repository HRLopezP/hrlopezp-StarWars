import { Link } from "react-router-dom";
import "../styles/componentes/navbar.css"
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Navbar = () => {

    const { store, dispatch } = useGlobalReducer()

    function deleteFavorito(data) {
        dispatch({ type: "DELETE_FAVORITO", payload: data._id })
    }

    return (
        <>
            <div className="container">
                <div className="row mt-2">
                    <div className="col-12 d-flex justify-content-between m-0 p-0">
                        <div className=" mt-4">
                            <Link to="/mejoras">
                                <i className="fa-brands fa-tiktok m-1 i-grande"></i>
                                <i className="fa-brands fa-instagram mx-2 i-grande"></i>
                                <i className="fa-brands fa-x-twitter m-1 i-grande"></i>
                                <i className="fa-brands fa-facebook mx-2 i-grande"></i>
                                <i className="fa-brands fa-youtube m-1 i-grande border-end pe-5"></i>
                            </Link>
                            <Link to="/mejoras">
                                <span className="btn-kids">KIDS</span>
                            </Link>
                        </div>
                        <div>
                            <Link to="/">
                                <img className="logo" src="https://infonegocios.info/content/images/2023/10/24/415577/conversions/star-wars-impactmkt-medium-size.jpg" alt="star Wars" />
                            </Link>
                        </div>
                        <div className="d-flex mt-4">
                            <span className="d-flex me-4">
                                <i className="fa-solid fa-magnifying-glass me-2 i-grande"></i>
                                <p>SEARCH</p>
                            </span>
                            <i className="fa-regular fa-user me-2 i-grande"></i>
                            <Link to="/mejoras">
                                <p>LOG IN</p>
                            </Link>
                            <ul className="sin-estilo">
                                <li className="nav-item dropdown m-0" >
                                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        FAVORITOS {store.favoritos.length}
                                    </a>
                                    <ul className="dropdown-menu sub-menu">
                                        {
                                            store.favoritos.map((item) => {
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
                        </div>
                    </div>
                </div>
            </div >

            <div className="container-fluid border-bottom border-dark">
                <div className="col-12 d-flex justify-content-center">
                    <nav >
                        <ul className="d-flex sin-estilo mb-0 ">
                            <li className="menus mx-4">
                                <a href="#">NEWS + FEATURES</a>
                                <ul className="sub-menu sin-estilo">
                                    <Link to="/mejoras">
                                        <li><span>THE LATEST</span></li>
                                        <li><span>ANDOR</span></li>
                                        <li><span>QUIZZES + POLLS</span></li>
                                        <li><span>BOCKS + COMICS</span></li>
                                    </Link>
                                </ul>
                            </li>
                            <li className="menus mx-4">
                                <a href="">VIDEO</a>
                            </li>
                            <li className="menus mx-4">
                                <a href="">FILMS</a>
                            </li>
                            <li className="menus mx-4">
                                <a href="#">SERIES</a>
                                <ul className="sub-menu sin-estilo">
                                    <Link to="/mejoras">
                                        <li><span>ANDOR</span></li>
                                        <li><span>AHSOKA</span></li>
                                        <li><span>THE MANDALORIAN</span></li>
                                        <li><span>ALL SERIES</span></li>
                                    </Link>
                                </ul>
                            </li>
                            <li className="menus mx-4">
                                <a href="#">GAMES + INTERACTIVE</a>
                                <ul className="sub-menu sin-estilo">
                                    <Link to="/mejoras">
                                        <li><span>VIEW ALL</span></li>
                                        <li><span>STAR WARS OUTLAWS</span></li>
                                        <li><span>AHSOKA</span></li>
                                        <li><span>VR + IMMERSIVE</span></li>
                                    </Link>
                                </ul>
                            </li>
                            <li className="menus mx-4">
                                <a href="#">DATABANK</a>
                                <ul className="sub-menu sin-estilo">
                                    <Link to="/mejoras">
                                        <li><span>ALL DATABANK</span></li>
                                        <li><span>GALAXY MAP</span></li>
                                        <li><span>ERAS</span></li>
                                    </Link>
                                </ul>
                            </li>
                            <li className="menus mx-4">
                                <a href="#">DISNEY +</a>
                                <ul className="sub-menu sin-estilo">
                                    <Link to="/mejoras">
                                        <li><span>STREAM NOW</span></li>
                                        <li><span>EXPLORE</span></li>
                                        <li><span>THE DISNEY BUNDLE</span></li>
                                    </Link>
                                </ul>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
            <div className="container-fluid">
                <div className="row text-center">
                    <Link to="/mejoras">
                        <span className="w-100 bg-black text-white border border border-0 my-3 letra-pequena">STAR WARS ON DISNEY+</span>
                    </Link>
                </div>
            </div>
            <div className="container-fluid my-4 p-2">
                <div className="input-group mb-3 align-items-center bg-dark rounded">
                    <input type="text" className="form-control fs-3 border border-0 bg-dark p-2 text-white"
                        placeholder="Search Databank"
                        aria-label="Recipient’s username"
                        aria-describedby="basic-addon2" />
                    <span ><i className="fa-solid fa-magnifying-glass me-3"></i></span>
                    <span className="me-4" id="basic-addon2">SEARCH</span>
                </div>
            </div>
        </>
    )
};