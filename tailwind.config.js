/** Build with `npm run build`; output is committed as assets/styles.css. */
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            },
            colors: {
                brand: {
                    obsidian: '#111111',
                    charcoal: '#242424',
                    muted: '#666662',
                    alabaster: '#F8F8F6',
                    studio: '#EFEFED',
                    paper: '#F5F2E9',
                    hairline: '#E5E5E0',
                    green: '#0B3B24',
                    greenHover: '#072818',
                    gold: '#C5A059',
                    goldDark: '#7F632C',
                },
            },
            // Smallest text sizes on the site: labels, then buttons and links.
            fontSize: {
                label: '0.6875rem',
                action: '0.75rem',
            },
            letterSpacing: {
                editorial: '0.12em',
                'wide-label': '0.08em',
            },
        },
    },
};
