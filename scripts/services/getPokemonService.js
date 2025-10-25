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
export {getPokemonApi};