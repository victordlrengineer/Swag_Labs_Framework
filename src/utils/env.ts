function getEnvVar(name: string, fallback?: string): string {
    const value = process.env[name] ?? fallback;

    if(!value){
        throw new Error(`Environment variable ${name} is not defined and no fallback value was provided.`);
    }
    return value;
}

export const ENV = {
    enviroment: getEnvVar('ENV', 'dev'),
    baseUrl: getEnvVar('BASE_URL', 'https://www.saucedemo.com/'),
    sauceUsername: getEnvVar('SAUCE_USERNAME'),
    saucePassword: getEnvVar('SAUCE_PASSWORD'),
} as const;