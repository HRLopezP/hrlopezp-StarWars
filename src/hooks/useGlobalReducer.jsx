import { useContext, useReducer, createContext, useEffect } from "react";
import storeReducer, { initialStore } from "../store"
import { getAllPeople } from "../services/apiStarWars";
import { getPlanets } from "../services/apiStarWars";
import { getVehicles } from "../services/apiStarWars";
import { getStarships } from "../services/apiStarWars";
import { getSpecies } from "../services/apiStarWars";

const StoreContext = createContext()

export function StoreProvider({ children }) {
    const [store, dispatch] = useReducer(storeReducer, initialStore())

    const loadPage = async () => {
        try {
            const [people, planets, vehicles, species, starships] = await Promise.all([
                getAllPeople(), 
                getPlanets(),
                getVehicles(),
                getSpecies(),
                getStarships(),
            ]);
            if (people && people.length > 0) {
                 dispatch({ type: "SET_PERSONAJES", payload: people });
            }
            if (planets && planets.length > 0) {
                 dispatch({ type: "SET_PLANETAS", payload: planets });
            }
            if (vehicles && vehicles.length > 0) {
                 dispatch({ type: "SET_VEHICULOS", payload: vehicles });
            }
             if (species && species.length > 0) {
                 dispatch({ type: "SET_SPECIES", payload: species });
            }
            if (starships && starships.length > 0) {
                 dispatch({ type: "SET_STARSHIPS", payload: starships });
            }
            
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadPage()
    }, [])

       useEffect(() => {
        localStorage.setItem("favoritos", JSON.stringify(store.favoritos));
    }, [store.favoritos])


    return <StoreContext.Provider value={{ store, dispatch }}>
        {children}
    </StoreContext.Provider>
}

export default function useGlobalReducer() {
    const { dispatch, store } = useContext(StoreContext)
    return { dispatch, store };
}