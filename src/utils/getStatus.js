export const getStatus = (status_input) => {
    let status = "";
    switch(Number(status_input)) {
        case 1:
            status = 'Active';
            break;
        case 2:
            status = 'Pending';
            break;
        case 6: 
            status = 'Expired';
            break;
        default:
            status = "";
    }
    return status;
}