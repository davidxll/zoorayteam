// Angular CLI sets ngDevMode to false in optimized builds.
declare const ngDevMode: boolean;
export const production = typeof ngDevMode !== 'undefined' && ngDevMode === false;
const api = production ? 'https://api.serodev.com' : 'api';

export const authEndpoint = `${api}/auth`;
export const recipeBookEndpoint = `${api}/recipe-book`;
