// Import necessary hooks and functions from React.
import { useContext, useReducer, createContext, useEffect } from "react";
import storeReducer, { initialStore } from "../store"  // Import the reducer and the initial state.

// Create a context to hold the global state of the application
// We will call this global state the "store" to avoid confusion while using local states
const StoreContext = createContext()

const URL_base = "https://www.swapi.tech/api/"

// Define a provider component that encapsulates the store and warps it in a context provider to 
// broadcast the information throught all the app pages and components.



export function StoreProvider({ children }) {
    // Initialize reducer with the initial state.
    const [store, dispatch] = useReducer(storeReducer, initialStore())
    // Provide the store and dispatch method to all child components.

    const getPerson = async () => {
        try {
            const response = await fetch(`${URL_base}people/`)
            const data = await response.json()
            dispatch({type:"GET_PERSONAJES", payload:data.results })
        } catch (error) {
            console.log(error)
        }
    }

    const getPlanets = async () => {
        try {
            const response = await fetch(`${URL_base}planets/`)
            const data = await response.json()
            dispatch({type: "GET_PLANETAS", payload: data.results})
        } catch (error) {
            console.log(error)
        }
    }

      const getVehicles = async () => {
            try {
                const response = await fetch(`${URL_base}vehicles/`)
                const data = await response.json()
                dispatch({type:"GET_VEHICULOS", payload: data.results})
            } catch (error) {
                console.log(error)
            }
        }

useEffect(()=>{
    getPerson(),
    getPlanets(),
    getVehicles()
}, [])


    return <StoreContext.Provider value={{ store, dispatch }}>
        {children}
    </StoreContext.Provider>
}

// Custom hook to access the global state and dispatch function.
export default function useGlobalReducer() {
    const { dispatch, store } = useContext(StoreContext)
    return { dispatch, store };
}