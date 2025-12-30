window.SITE_CONFIG = {
    branding: {
    useCarnegieVariant: true, // set to true to flip to Carnegie Red accents
    },
    hero: {
    name: 'Ishani Tripathy', // <<< EDIT NAME
    subtitle: 'MBA Candidate at Harvard Business School', // <<< EDIT SUBTITLE
    backgroundImage: 'assets/images/gallery-bg4.jpg', // replace with your image path
    
    // Optional full-body portrait (not a background). Leave '' to hide.
    fullBodyImage: 'assets/images/hero.jpg', // provide assets/images/hero-portrait.jpg if you want the portrait shown
    fullBodyAlt: 'Ishani full body portrait',
    
    links: {
    linkedin: 'https://www.linkedin.com/in/ishani-tripathy', // <<< EDIT LINKEDIN URL
    instagram: 'https://www.instagram.com/itrips7/', // <<< EDIT INSTAGRAM URL
    },
    },
    gallery: {
        backgroundImage: 'assets/images/gallery-bg3.jpg', // optional background for page 2
        images: [
        // <<< Add/remove images (carousel will auto-wire)
        'assets/images/carousel-1.jpg',
        'assets/images/carousel-2.jpg',
        'assets/images/carousel-3.jpg',
        'assets/images/carousel-4.jpg',
        'assets/images/carousel-5.jpg',
        'assets/images/carousel-6.jpg',
        'assets/images/carousel-7.jpg',
        'assets/images/carousel-8.jpg',
        ],
        autoplayMs: 2800, // time between slides
        },
        education: [
        // === COPY FROM HERE to add another education entry ===
        {
        logo: 'assets/professional-logos/hbs.png',
        institution: 'Harvard Business School',
        degree: 'MBA',
        details: '',
        gpa: '',
        dates: '2026 – 2028',
        },
        {
        logo: 'assets/professional-logos/cmu.png', 
        institution: 'Carnegie Mellon University',
        degree: 'Bachelor of Science, Chemical Engineering',
        details: 'Relevant Coursework: Organic Chemistry, Physical Chemistry, Process Design, Transport Phenomena, Thermodynamics, Reaction Engineering',
        gpa: '3.85/4.0',
        dates: 'Aug 2020 – May 2024',
        },
        ],experiences: [
            // Latest first, grouped by company
            {
                logo: 'assets/professional-logos/citi.png',
                company: 'Citi',
                location: 'New York, NY',
                roles: [
                    {
                        title: 'Investment Banking Summer Associate',
                        dates: 'Jun 2025 – Aug 2025',
                        bullets: [
                            'Covered Consumer & Retail clients; supported pitch materials and models for strategic alternatives.',
                        ],
                    },
                ],
            },
            {
                logo: 'assets/professional-logos/pg.png',
                company: 'Procter & Gamble',
                location: 'Cincinnati, OH',
                roles: [
                    {
                        title: 'Process Development Scientist',
                        dates: 'Jul 2022 – Jul 2024',
                        bullets: [
                            'Built Life Cycle Analysis (LCA) estimation model to quantify carbon footprint of new-to-world materials and guide raw material/energy choices.',
                            'Led cross-functional teams and external manufacturers to prototype alternatives constrained by supply chain.',
                            'Validated and executed pilot plant scale-up with external manufacturer partners.',
                        ],
                    },
                    {
                        title: 'Process Development Associate Scientist',
                        dates: 'Jun 2021 – Jun 2022',
                        bullets: [
                            'Implemented predictive chemistry modeling on gPROMS to forecast synthesis and process scale-up.',
                        ],
                    },
                    {
                        title: 'Process and Formulation R&D Intern',
                        dates: 'Apr 2019 – Oct 2019',
                        bullets: [
                            'Optimized structurant technology for shampoo stability under cosmetic shampoo platforms.',
                            'Designed mechanisms for efficient transformation at pilot plant scale, resolving continuous vs single-pass heat exchanger limitations.',
                            'Identified $200K/year raw material cost savings via improved structurant prototype.',
                        ],
                    },
                ],
            },
            {
                logo: 'assets/professional-logos/exxonmobil.png',
                company: 'ExxonMobil',
                location: 'Houston, TX',
                roles: [
                    {
                        title: 'Upstream Process Engineering Intern',
                        dates: 'Jun 2020 – Aug 2020',
                        bullets: [
                            'Projected energy savings opportunities across manufacturing design recommendations.',
                            'Built and validated thermal equilibrium packages for natural gas dehydration on PROMAX and Aspen HYSYS to enable virtual plant operations.',
                        ],
                    },
                ],
            },
            {
                logo: 'assets/professional-logos/cmu.png',
                company: 'Carnegie Mellon University',
                location: 'Pittsburgh, PA',
                roles: [
                    {
                        title: 'Undergraduate Research Assistant, Complex Fluids & Engineering Lab – Walker Group',
                        dates: 'Dec 2018 – May 2020',
                        bullets: [
                            'Researched macroscopic techniques to characterize emulsification in oil/water and oil/oil systems using block-copolymer surfactants.',
                            'Studied spontaneous emulsification through interfacial agitation between water/oil systems.',
                            'Tested nucleation ability in saturated and dry Dodecane oil environments.',
                        ],
                    },
                ],
            },
            {
                logo: 'assets/professional-logos/timken.png',
                company: 'The Timken Company',
                location: 'Canton, OH',
                roles: [
                    {
                        title: 'R&D Intern',
                        dates: 'Mar 2018 – Aug 2018',
                        bullets: [
                            'Designed grease cleanliness evaluation procedure for lubrication quality testing.',
                            'Reduced manufacturing costs by identifying rapid oxidation issues via FTIR testing of coolant systems.',
                            'Improved NASCAR RacePac bearing lubrication by testing mechanical stability and temperature performance.',
                        ],
                    },
                ],
            },
            ],
            contact: {
            email: 'ishanitripathy@icloud.com', // <<< EDIT EMAIL
            linkedin: 'https://www.linkedin.com/in/ishani-tripathy/', // <<< EDIT LINKEDIN
            },
            
            };
