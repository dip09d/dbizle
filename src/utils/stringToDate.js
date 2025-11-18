export const stringToDate = (stringDate) => {
    const cleanedDateString = stringDate.replace(/(\d+)(st|nd|rd|th)/, "$1");
    const dateObj = new Date(cleanedDateString);
    return dateObj;
}