export const formatDate = (dateString: string, locale: string = "en"): string => {
    if (!dateString) return "";

    // Replace space with T to make it a valid ISO string for Date constructor
    // Handling "2026-02-23 23:29:36" -> "2026-02-23T23:29:36"
    const formattedString = dateString.includes(" ") ? dateString.replace(" ", "T") : dateString;
    const date = new Date(formattedString);

    // Check if date is valid
    if (isNaN(date.getTime())) return dateString;

    return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(date);
};
