export const initialStore = () => {
  return {
    message: null,
    personajes_Star: [],
    planetas_Star: [],
    vehiculos_Star: [],
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_task':

      const { id, color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };

    case "GET_PERSONAJES":
      return {
        ...store,
        personajes_Star: action.payload
      }

    case "GET_PLANETAS":
      return {
        ...store,
        planetas_Star: action.payload
      }

      case "GET_VEHICULOS":
        return {
          ...store,
          vehiculos_Star: action.payload
        }
    default:
      throw Error('Unknown action.');
  }
}
