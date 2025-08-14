
export const API_URLS = {
    BASE_URL: 'https://app.ticketmaster.com/discovery/v2',
    API_KEY: 'ikmp5VEMfCCTYrAlj3xtEa2jOhlFAklh',
    // https://app.ticketmaster.com/discovery/v2/events.json?apikey=ikmp5VEMfCCTYrAlj3xtEa2jOhlFAklh
};

export const API_ENDPOINTS = {
    EVENTS: {
        SEARCH: '/events.json',
        DETAILS: (eventId: string) => `/events/${eventId}.json`,
    },

};