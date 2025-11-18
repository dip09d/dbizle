export const formatDate = (date, formatType = 'dd/mm/yyyy') => {
    if (!date || date == "N/A") {
        return '';
    }
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const getOrdinal = (n) => {
        if (n > 3 && n < 21) return n + 'th';
        switch (n % 10) {
            case 1: return n + 'st';
            case 2: return n + 'nd';
            case 3: return n + 'rd';
            default: return n + 'th';
        }
    };

    if (formatType === 'long') {
        return `${getOrdinal(parseInt(day))} ${months[parseInt(month) - 1]} ${year}`;
    }

    if (formatType === 'yyyy/mm/dd') {
        return `${year}/${month}/${day}`;
    }

    if (formatType === 'dd-mm-yyyy') {
        return `${day}-${month}-${year}`;
    }

    if (formatType == 'YYYY-MM') {
        return `${year}-${month}`;
    }

    // Default to dd/mm/yyyy
    return `${day}/${month}/${year}`;
}

