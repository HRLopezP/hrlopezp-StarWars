import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { DetallesPersonajes } from "./pages/DetallePersonajes";
import { DetallesPanetas } from "./pages/DetallePlanetas";
import { DetallesVehiculos } from "./pages/DetallesVehiculos";
import { Mejoras } from "./components/Mejoras";
import { DetallesStarships } from "./pages/DatallesStarships";
import { DetallesSpecies } from "./pages/DetallesSpecies";



export const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>} >
        <Route path= "/" element={<Home />} />
        <Route path="/personajes/:theid" element={<DetallesPersonajes />} />
        <Route path="/planetas/:idPlanet" element={<DetallesPanetas />} />
        <Route path="/vehiculos/:idvehiculo" element={<DetallesVehiculos />} />
        <Route path="/especies/:idSpecie" element={<DetallesSpecies/>} />
        <Route path="/naves-espaciales/:idShip" element={<DetallesStarships/>} />
        <Route path= "/mejoras" element={<Mejoras />} />
      </Route>
    )
);