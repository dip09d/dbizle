export async function getTranslation(locale='en') {
    if(!locale || locale == 'en') return null;
    
    try {
        const res = await import(`../locales/${locale}.json`);
        const defaultObject = res.default;
        return defaultObject;
    } catch (error) {
        return null
    }
}