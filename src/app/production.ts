// Angular CLI sets ngDevMode to false in optimized builds.
declare const ngDevMode: boolean;
export const PRODUCTION =
  typeof ngDevMode !== 'undefined' && ngDevMode === false;
