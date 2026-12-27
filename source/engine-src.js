/* everything 3D, packed into engine.js */
import * as WC from './world.js';import {makeGames,BUILD,BOSSES,SUSPECTS} from './games.js';import * as pets from './pets.js';
export {WC,makeGames};export const PT={...pets,BUILD,BOSSES,SUSPECTS};
