const baseUrl = 'https://pokeapi.co/api/v2';
// Using Axios (Async Await)

async function getPokemonApi(pokemonName) {
    const endpoint = `${baseUrl}/pokemon/${pokemonName}`;

    try{
        const repsonse = await axios.get(endpoint);

        const data = await repsonse.data;

        return {
            success: true,
            data: data
        };
    } catch (error) {

        return {
            success: false,
            error: error
        };

     }
        
}

async function getAbilitiesApi() {
    const endpoint = `${baseUrl}/ability`;

    try{
        const repsonse = await axios.get(endpoint);

        const data = await repsonse.data;

        return {
            success: true,
            data: data
        };
    } catch (error) {

        return {
            success: false,
            error: error
        };

     }
        
}


async function getBerryApi() {
    const endpoint = `${baseUrl}/berry`;

    try{
        const repsonse = await axios.get(endpoint);

        const data = await repsonse.data;

        return {
            success: true,
            data: data
        };
    } catch (error) {

        return {
            success: false,
            error: error
        };

     }
        
}

async function getIdApi (id) {
    const endpoint = `${baseUrl}/ability/${id}/`;
    
    try{
        const repsonse = await axios.get(endpoint);

        const data = await repsonse.data;

        return {
            success: true,
            data: data
        };
    } catch (error) {

        return {
            success: false,
            error: error
        };

     }
        
}

async function getIdTypeApi (id) {
    const endpoint = `${baseUrl}/type/${id}/`;
    
    try{
        const repsonse = await axios.get(endpoint);

        const data = await repsonse.data;

        return {
            success: true,
            data: data
        };
    } catch (error) {

        return {
            success: false,
            error: error
        };

     }
        
}

async function getNatureIdeApi (id) {
    const endpoint = `${baseUrl}/nature/${id}/`;
    
    try{
        const repsonse = await axios.get(endpoint);

        const data = await repsonse.data;

        return {
            success: true,
            data: data
        };
    } catch (error) {

        return {
            success: false,
            error: error
        };

     }
        
}
export {getPokemonApi, getAbilitiesApi, getBerryApi, getIdApi, getIdTypeApi, getNatureIdeApi};