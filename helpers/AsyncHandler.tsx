// Yleinen asynkroninen virheenkäsittelijä
export async function AsyncHandler<T>(fn: () => Promise<T>): Promise<T | undefined>{
    try {
        return await fn();
    } catch(error) {
        console.error('Virhe AsyncHandlerissa:', error);
    }
}
