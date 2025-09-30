export const initialStore = () => {
  return {
    personajes_Star: JSON.parse(localStorage.getItem("people")) || [],
    planetas_Star: JSON.parse(localStorage.getItem("planets")) || [],
    vehiculos_Star: JSON.parse(localStorage.getItem("vehicles")) || [],
    starships_Star: JSON.parse(localStorage.getItem("starships")) || [],
    species_Star: JSON.parse(localStorage.getItem("species")) || [],
    favoritos: JSON.parse(localStorage.getItem("favoritos")) || [],
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "SET_PERSONAJES":
      return {
        ...store,
        personajes_Star: action.payload
      }

    case "SET_PLANETAS":
      return {
        ...store,
        planetas_Star: action.payload
      }

    case "SET_VEHICULOS":
      return {
        ...store,
        vehiculos_Star: action.payload
      }

      case "SET_SPECIES":
      return {
        ...store,
        species_Star: action.payload
      }

    case "SET_STARSHIPS":
      return {
        ...store,
        starships_Star: action.payload
      }

    case "SET_FAVORITOS":
      return {
        ...store,
        favoritos: [...store.favoritos, action.payload]
      }

    case "DELETE_FAVORITO":
      return {
        ...store,
        favoritos: store.favoritos.filter((item) => item._id !== action.payload)
      }
    default:
      throw Error('Unknown action.');
  }
}
