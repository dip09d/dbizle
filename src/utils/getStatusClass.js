export const getStatusClass = (status) => {
    let className = "";

    switch(Number(status)) {
        case 1:
            className = "green";
            break;
        case 2:
            className = "yellow";
            break;
        case 6:
            className = "red";
            break;
        default:
            className = "";
    }
    return className;
}