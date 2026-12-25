/** An error with a code the pages turn into words: wrong | offline | notStudent | tooMany | server. */
export const problem = (code, message) => Object.assign(new Error(message || code), { code })
