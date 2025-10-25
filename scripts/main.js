// Imports
// from services (./root folder)/current folder(getPokemonService.js)
import { getPokemonApi } from './services/getPokemonService.js'

console.log("hello, world");
// Imports
// Starting point = base url (pokemon url)

// Varibles
const content = document.getElementById('content');

// Group 1: Pokemon Data Fetching
// 1. Fetch and log  e.g. squirtleResponse.data.name (meaning I want the repsonse from the data to render a name) console.log() 
 async function fetchPokemonApi() {
    const eeveeResponse = await getPokemonApi('eevee');
    const pikachuResponse = await getPokemonApi ('pikachu');
    const jigglyPuffResponse = await getPokemonApi('jigglyPuff'); 

console.log('Name: ', eeveeResponse.data.name);
console.log('Abilities: ', eeveeResponse.data.abilities);

console.log('Name: ', pikachuResponse.data.name);
console.log('Types: ', pikachuResponse.data.types)

console.log('Name: ', jigglyPuffResponse.data.name);
console.log('Weight ', jigglyPuffResponse.data.weight);
};
 fetchPokemonApi();

//  Group 2: Miscellaneous API Calls
// 1. Fetch and log the name of the second Pokemon.

async function fetchListPokemonApi() {
    const ivysaurResponse = await getPokemonApi('ivysaur');
console.log('Name:', ivysaurResponse.data.name)
console.log('Berry:', ivysaurResponse.data.berry.flavor);
}


