const validateEmail = (email) => {
    const result = String(email).toLowerCase().match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
    return result;
};

module.exports = validateEmail;