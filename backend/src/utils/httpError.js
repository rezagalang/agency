export const httpError = (status, message, code = 'ERROR') => Object.assign(new Error(message), { status, code })
