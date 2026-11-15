// Edit these to change what the prompt shows.
export const LOCATION = 'Helsinki, FI';

/** Year professional work began; the prompt derives "Ny professional" from it. */
export const CAREER_START_YEAR = 2023;
export const yearsProfessional = () => new Date().getFullYear() - CAREER_START_YEAR;
