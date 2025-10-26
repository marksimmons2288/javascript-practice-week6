// Imports
// from services (./root folder)/current folder(getPokemonService.js)
import { getPokemonApi, getAbilitiesApi, getBerryApi, getIdApi, getIdTypeApi, getNatureIdeApi } from './services/getPokemonService.js'

console.log("hello, world");
// Imports
// Starting point = base url (pokemon url)

// Varibles
const content = document.getElementById('content');

// Group 1: Pokemon Data Fetching
// 1. Fetch and log  e.g. squirtleResponse.data.name (meaning I want the repsonse from the data to render a name) console.log() 
 
    const eeveeResponse = await getPokemonApi('eevee');
    const pikachuResponse = await getPokemonApi ('pikachu');
    const jigglyPuffResponse = await getPokemonApi('jigglyPuff'); 

console.log('Name: ', eeveeResponse.data.name);
console.log('Abilities: ', eeveeResponse.data.abilities);

console.log('Name: ', pikachuResponse.data.name);
console.log('Types: ', pikachuResponse.data.types)

console.log('Name: ', jigglyPuffResponse.data.name);
console.log('Weight ', jigglyPuffResponse.data.weight);

 

//  Group 2: Miscellaneous API Calls
// 1. Fetch and log the name of the second Pokemon.(2nd pokemon on the list)

    const nameResponse = await getPokemonApi('ivysaur');
console.log('Name:', nameResponse.data.name);

//2. Fetch and log the flavor of the 1st berry
const berryResponse = 
    await getBerryApi ();

    console.log('Berry Flavor:',berryResponse.data.results[0].name)

//3. Fetch and log the name of the 1st ability
    const abilitiesResponse = await getAbilitiesApi();

console.log('Ability Name: ',abilitiesResponse.data.results[0].name);

// Advanced Api Calls by ID

// 1. Fetch ability data by ID and log ability name and effect
    const idResponse = await getIdApi (65);

console.log('Ability Name: ' ,idResponse.data.name);

console.log('Effect:', idResponse.data.effect_changes)

// 3. Fetch type data by ID and log the type name and its damage relations

const idTypeResponse = await getIdTypeApi(1);

console.log('Type Name: ', idTypeResponse.data.name);

console.log('Damage Relations:', idTypeResponse.data.damage_relations);

// 4. Fetch nature name by ID and log nature name and characteristics
const natureIdResponse = await getNatureIdeApi(19);

console.log('Nature Name:', natureIdResponse.data.name);
 console.log('Characteristics:', natureIdResponse.data)




