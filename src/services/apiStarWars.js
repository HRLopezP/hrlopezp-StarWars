import { initialStore } from "../store";

const URL_BASE = "https://www.swapi.tech/api/"

export const getAllPeople = async () => {
    let arrayAux = initialStore().personajes_Star;
    try {
        if (arrayAux.length === 0) {
            const response = await fetch(`${URL_BASE}people`)
            const data = await response.json()
            arrayAux = await Promise.all(
                data.results.map(async (item) => {
                    const responseDetail = await fetch(item.url)
                    const dataDetail = await responseDetail.json()
                    dataDetail.result.properties["image"] = `https://raw.githubusercontent.com/breatheco-de/swapi-images/refs/heads/master/public/images/people/${item.uid}.jpg`
                    return dataDetail.result
                })
            )
            localStorage.setItem("people", JSON.stringify(arrayAux))
        } 
        return arrayAux
    } catch (error) {
        console.log(error)
        return []
    }
}

export const getPlanets = async () => {
    let arrayAuxi = initialStore().planetas_Star;
    try {
        if (arrayAuxi.length === 0) {
            const responses = await fetch(`${URL_BASE}planets`)
            const datas = await responses.json()
            arrayAuxi = await Promise.all(
                datas.results.map(async (item) => {
                    const responseDetailPlanet = await fetch(item.url)
                    const dataDetailPlanet = await responseDetailPlanet.json()
                    dataDetailPlanet.result.properties["image"] = `https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/planets/${item.uid}.jpg`
                    return dataDetailPlanet.result
                })
            )
            localStorage.setItem("planets", JSON.stringify(arrayAuxi))
        } 
        return arrayAuxi

    } catch (error) {
        console.log(error)
        return []
    }
}


export const getVehicles = async () => {
    let arrayAuxil = initialStore().vehiculos_Star;
    try {
        if (arrayAuxil.length === 0) {
            const responsiv = await fetch(`${URL_BASE}vehicles`)
            const datos = await responsiv.json()
            arrayAuxil = await Promise.all(
                datos.results.map(async (item) => {
                    const responseDetailVehicle = await fetch(item.url)
                    const dataDetailVehicle = await responseDetailVehicle.json()
                    dataDetailVehicle.result.properties["image"] = `https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/vehicles/${item.uid}.jpg`
                    return dataDetailVehicle.result
                })
            )
            localStorage.setItem("vehicles", JSON.stringify(arrayAuxil))
        } 
        return arrayAuxil
    } catch (error) {
        console.log(error)
        return []
    }
}

export const getStarships = async () => {
    let arrayAuxili = initialStore().starships_Star;
    try {
        if (arrayAuxili.length === 0) {
            const responsev = await fetch(`${URL_BASE}starships`)
            const datass = await responsev.json()
            arrayAuxili = await Promise.all(
                datass.results.map(async (item) => {
                    const responseDetailStarships = await fetch(item.url)
                    const dataDetailStarship = await responseDetailStarships.json()
                    dataDetailStarship.result.properties["image"] = `https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/starships/${item.uid}.jpg`
                    return dataDetailStarship.result
                })
            )
            localStorage.setItem("starships", JSON.stringify(arrayAuxili))
        } 
        return arrayAuxili
    } catch (error) {
        console.log(error)
        return []
    }
}


export const getSpecies = async () => {
    let arrayAuxilia = initialStore().species_Star;
    try {
        if (arrayAuxilia.length === 0) {
            const responsevv = await fetch(`${URL_BASE}species`)
            const dataass = await responsevv.json()
            arrayAuxilia = await Promise.all(
                dataass.results.map(async (item) => {
                    const responseDetailSpecies = await fetch(item.url)
                    const dataDetailSpecies = await responseDetailSpecies.json()
                    dataDetailSpecies.result.properties["image"] = `https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/species/${item.uid}.jpg`
                    return dataDetailSpecies.result
                })
            )
            localStorage.setItem("species", JSON.stringify(arrayAuxilia))
        } 
        return arrayAuxilia
    } catch (error) {
        console.log(error)
        return []
    }
}
