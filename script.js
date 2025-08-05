// Kurs-Daten mit realistischen Titeln
const coursesData = {
    online: [
        {
            id: 1,
            title: "Grundlagen der Tabellenkalkulation",
            format: "slk",
            digcompedu: "2.1",
            description: "Lernen Sie die Grundfunktionen von Tabellenkalkulationen kennen: Formeln, Diagramme und Datenanalyse für den Schulalltag.",
            dates: "Selbstlernkurs - jederzeit verfügbar",
            booked: false
        },
        {
            id: 2,
            title: "Digitale Präsentationen erstellen",
            format: "esession",
            digcompedu: "1.2",
            description: "Moderne Präsentationstechniken und -tools für den Unterricht kennenlernen und anwenden.",
            dates: "15.08.2025 - 16:00-17:30 Uhr",
            booked: false
        },
        {
            id: 3,
            title: "Lernplattformen für Einsteiger",
            format: "mos",
            digcompedu: "3.1",
            description: "Grundlagen von Lernplattformen. Kurse erstellen, Materialien bereitstellen und Lernfortschritte verfolgen.",
            dates: "Modulares Online-Seminar - 4 Termine",
            booked: false
        },
        {
            id: 4,
            title: "Blended Learning im Fremdsprachenunterricht",
            format: "blended",
            digcompedu: "1.1",
            description: "Kombiniertes Lernen mit Online- und Präsenzphasen. Effektive Methoden für moderne Sprachvermittlung.",
            dates: "22.08.2025 - 28.08.2025",
            booked: false
        },
        {
            id: 5,
            title: "Cybersicherheit in der Schule",
            format: "slk",
            digcompedu: "2.1",
            description: "Schützen Sie Ihre digitale Schulumgebung. Datenschutz, sichere Passwörter und Netzwerksicherheit.",
            dates: "Selbstlernkurs - jederzeit verfügbar",
            booked: false
        },
        {
            id: 6,
            title: "Video-Konferenzen professionell moderieren",
            format: "esession",
            digcompedu: "1.2",
            description: "Video-Konferenz-Tools erfolgreich für Unterricht und Besprechungen einsetzen.",
            dates: "30.08.2025 - 14:00-16:00 Uhr",
            booked: false
        },
        {
            id: 7,
            title: "Kollaborative Online-Tools",
            format: "mos",
            digcompedu: "1.2",
            description: "Digitale Werkzeuge für die Online-Zusammenarbeit und interaktive Gestaltung im Unterricht.",
            dates: "Modulares Online-Seminar - 3 Termine",
            booked: false
        },
        {
            id: 8,
            title: "Flipped Classroom Konzepte",
            format: "blended",
            digcompedu: "3.1",
            description: "Umgedrehter Unterricht: Theorie zu Hause, Praxis in der Schule. Methoden und praktische Umsetzung.",
            dates: "05.09.2025 - 12.09.2025",
            booked: false
        },
        {
            id: 21,
            title: "Künstliche Intelligenz im Unterricht",
            format: "esession",
            digcompedu: "2.1",
            description: "KI-Tools sinnvoll und verantwortlich im Bildungsbereich einsetzen - Möglichkeiten und Grenzen.",
            dates: "12.09.2025 - 15:00-16:30 Uhr",
            booked: false
        },
        {
            id: 22,
            title: "Digitale Spiele im Mathematikunterricht",
            format: "mos",
            digcompedu: "3.1",
            description: "Gamification und Educational Games für mehr Motivation im Mathematikunterricht.",
            dates: "Modulares Online-Seminar - 5 Termine",
            booked: false
        },
        {
            id: 23,
            title: "Podcasting in der Schule",
            format: "slk",
            digcompedu: "1.2",
            description: "Von der Idee bis zur Veröffentlichung - Schulpodcasts als kreatives Lernmedium.",
            dates: "Selbstlernkurs - jederzeit verfügbar",
            booked: false
        },
        {
            id: 24,
            title: "Office-Anwendungen für Lehrkräfte",
            format: "blended",
            digcompedu: "2.1",
            description: "Textverarbeitung, Präsentationen, Notizen und Kommunikationstools effizient im Schulalltag nutzen.",
            dates: "18.09.2025 - 25.09.2025",
            booked: false
        },
        {
            id: 25,
            title: "Interaktive Whiteboards effektiv nutzen",
            format: "esession",
            digcompedu: "3.1",
            description: "Smartboards und interaktive Displays optimal für den Unterricht einsetzen.",
            dates: "20.09.2025 - 16:00-18:00 Uhr",
            booked: false
        },
        {
            id: 26,
            title: "Videobearbeitung für Einsteiger",
            format: "mos",
            digcompedu: "1.2",
            description: "Mit einfachen Tools professionelle Lernvideos erstellen und bearbeiten.",
            dates: "Modulares Online-Seminar - 4 Termine",
            booked: false
        },
        {
            id: 27,
            title: "Digitale Leseförderung",
            format: "slk",
            digcompedu: "3.1",
            description: "E-Books, Hörbücher und Apps zur Förderung der Lesekompetenz einsetzen.",
            dates: "Selbstlernkurs - jederzeit verfügbar",
            booked: false
        }
    ],
    praesenz: [
        {
            id: 9,
            title: "Robotik in der Grundschule",
            format: "praesenz",
            subject: "mint",
            digcompedu: "3.1",
            provider: "alp",
            description: "Hands-On Workshop mit Robotik-Sets. Programmieren lernen für die Kleinsten.",
            dates: "18.08.2025 - 09:00-16:00 Uhr, ALP Dillingen"
        },
        {
            id: 10,
            title: "Französisch mit digitalen Medien",
            format: "praesenz",
            subject: "fremdsprachen",
            digcompedu: "2.1",
            provider: "rlfb",
            description: "Interaktive Übungen, Apps und Online-Ressourcen für den modernen Französischunterricht.",
            dates: "25.08.2025 - 26.08.2025, München"
        },
        {
            id: 11,
            title: "Digitale Musikproduktion im Unterricht",
            format: "praesenz",
            subject: "musik",
            digcompedu: "3.1",
            provider: "schilf",
            description: "Musik digital erstellen und bearbeiten mit Schülern - Software und Methoden.",
            dates: "02.09.2025 - 14:00-18:00 Uhr, Augsburg"
        },
        {
            id: 12,
            title: "3D-Modellierung für den Kunstunterricht",
            format: "praesenz",
            subject: "kunst",
            digcompedu: "2.1",
            provider: "alp",
            description: "Kreative 3D-Gestaltung im digitalen Kunstunterricht mit verschiedenen Tools.",
            dates: "08.09.2025 - 09.09.2025, ALP Dillingen"
        },
        {
            id: 13,
            title: "Mathematik mit Tablet-Apps",
            format: "praesenz",
            subject: "mint",
            digcompedu: "1.1",
            provider: "rlfb",
            description: "Mathematik-Apps und digitale Werkzeuge für den modernen Mathematikunterricht.",
            dates: "15.09.2025 - 10:00-16:00 Uhr, Nürnberg"
        },
        {
            id: 14,
            title: "Englisch sprechen mit KI-Tools",
            format: "praesenz",
            subject: "fremdsprachen",
            digcompedu: "1.2",
            provider: "sonstige",
            description: "Sprachassistenten und KI-basierte Tools für die Förderung mündlicher Kompetenzen.",
            dates: "22.09.2025 - 09:00-17:00 Uhr, Regensburg"
        },
        {
            id: 15,
            title: "Chemie-Experimente virtuell durchführen",
            format: "praesenz",
            subject: "mint",
            digcompedu: "3.1",
            provider: "alp",
            description: "Virtuelle Labore und Simulationen für sicheren und anschaulichen Chemieunterricht.",
            dates: "29.09.2025 - 30.09.2025, ALP Dillingen"
        },
        {
            id: 16,
            title: "Digitale Kunstgeschichte erleben",
            format: "praesenz",
            subject: "kunst",
            digcompedu: "2.1",
            provider: "schilf",
            description: "VR-Museumsbesuche und interaktive Kunstanalyse mit digitalen Werkzeugen.",
            dates: "06.10.2025 - 14:00-18:00 Uhr, Würzburg"
        },
        {
            id: 28,
            title: "Künstliche Intelligenz verstehen und bewerten",
            format: "praesenz",
            subject: "mint",
            digcompedu: "2.1",
            provider: "alp",
            description: "KI-Systeme verstehen, kritisch bewerten und ethische Aspekte im Unterricht thematisieren.",
            dates: "10.10.2025 - 11.10.2025, ALP Dillingen"
        },
        {
            id: 29,
            title: "Digitale Spiele entwickeln mit visueller Programmierung",
            format: "praesenz",
            subject: "mint",
            digcompedu: "3.1",
            provider: "rlfb",
            description: "Programmieren lernen durch Spielentwicklung - kreative Informatik in der Schule.",
            dates: "15.10.2025 - 09:00-16:00 Uhr, München"
        },
        {
            id: 30,
            title: "Podcast-Produktion im Deutschunterricht",
            format: "praesenz",
            subject: "fremdsprachen",
            digcompedu: "1.2",
            provider: "schilf",
            description: "Schüler*innen erstellen eigene Podcasts - Medienkompetenz und Sprachförderung verbinden.",
            dates: "20.10.2025 - 14:00-18:00 Uhr, Bamberg"
        },
        {
            id: 31,
            title: "Office-Anwendungen Workshop für Fortgeschrittene",
            format: "praesenz",
            subject: "mint",
            digcompedu: "2.1",
            provider: "alp",
            description: "Erweiterte Funktionen von Textverarbeitung, Präsentationen und Kommunikationstools für die schulische Zusammenarbeit.",
            dates: "25.10.2025 - 09:00-17:00 Uhr, ALP Dillingen"
        },
        {
            id: 32,
            title: "Interaktive Tafeln kreativ einsetzen",
            format: "praesenz",
            subject: "mint",
            digcompedu: "3.1",
            provider: "rlfb",
            description: "Methodenvielfalt am Smartboard - von der Präsentation zur interaktiven Lernumgebung.",
            dates: "30.10.2025 - 10:00-16:00 Uhr, Erlangen"
        },
        {
            id: 33,
            title: "Video-Tutorials erstellen und einsetzen",
            format: "praesenz",
            subject: "kunst",
            digcompedu: "1.2",
            provider: "sonstige",
            description: "Professionelle Erklärvideos produzieren und im Unterricht gewinnbringend nutzen.",
            dates: "05.11.2025 - 14:00-18:00 Uhr, Passau"
        },
        {
            id: 34,
            title: "Digitale Leseförderung in der Praxis",
            format: "praesenz",
            subject: "fremdsprachen",
            digcompedu: "3.1",
            provider: "alp",
            description: "E-Reader, Lese-Apps und digitale Bibliotheken erfolgreich im Deutschunterricht nutzen.",
            dates: "10.11.2025 - 11.11.2025, ALP Dillingen"
        }
    ]
};

// Format-Namen für Anzeige
const formatNames = {
    slk: 'SLK',
    mos: 'MOS', 
    blended: 'Blended',
    esession: 'eSession',
    praesenz: 'Präsenz'
};

// Format-Badges (SVG URLs)
const formatBadges = {
    slk: 'https://fibs.alp.dillingen.de/_assets/ff6d348dff8a4dac0361616276a87fda//Images/Badges/ALP_selbstlernkurs.svg',
    mos: 'https://fibs.alp.dillingen.de/_assets/ff6d348dff8a4dac0361616276a87fda//Images/Badges/ALP_moderiertes-onlineseminar.svg',
    blended: 'https://fibs.alp.dillingen.de/_assets/ff6d348dff8a4dac0361616276a87fda//Images/Badges/online.svg',
    esession: 'https://fibs.alp.dillingen.de/_assets/ff6d348dff8a4dac0361616276a87fda//Images/Badges/fortbildung.svg',
    praesenz: 'https://fibs.alp.dillingen.de/_assets/ff6d348dff8a4dac0361616276a87fda//Images/Badges/fortbildung.svg'
};

// Fach-Namen für Anzeige
const subjectNames = {
    mint: 'MINT',
    fremdsprachen: 'Fremdsprachen',
    musik: 'Musik',
    kunst: 'Kunst'
};

// Anbieter-Namen für Anzeige
const providerNames = {
    alp: 'ALP Dillingen',
    rlfb: 'RLFB',
    schilf: 'SCHILF',
    sonstige: 'Sonstige'
};

// Aktuelle Filter
let currentFilters = {
    format: 'none', // Beginnt mit 'none' statt 'all'
    courseFormat: '',
    digcompedu: '',
    subject: '',
    provider: '',
    searchTerm: ''
};

// Gebuchte Kurse verwalten
let bookedCourses = new Set();

document.addEventListener('DOMContentLoaded', function() {
    // Format Toggle Buttons
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const onlineCourses = document.getElementById('online-courses');
    const praesenzCourses = document.getElementById('praesenz-courses');
    const filterSection = document.getElementById('filter-section');
    const searchInput = document.querySelector('.search-input');
    
    // Initial state: hide all courses until user interaction
    onlineCourses.style.display = 'none';
    praesenzCourses.style.display = 'none';
    
    // Show welcome message instead
    showWelcomeMessage();
    
    toggleButtons.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const wasActive = this.classList.contains('active');
            const selectedFormat = this.dataset.format;
            
            if (wasActive) {
                // Erneuter Klick auf aktiven Button - zurück zum Anfangszustand
                this.classList.remove('active');
                currentFilters.format = 'none';
                
                // Suchfeld zurücksetzen
                searchInput.value = '';
                currentFilters.searchTerm = '';
                
                // Filter zurücksetzen
                resetAllFilters();
                
                // Filter ausblenden
                filterSection.style.display = 'none';
                
                // Zurück zur Willkommensnachricht
                showWelcomeMessage();
                
            } else {
                // Neuer Button aktiviert
                toggleButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Suchfeld bleibt erhalten beim Formatwechsel (aber nicht bei Reset)
                
                // Update current format
                currentFilters.format = selectedFormat;
                
                // Clear welcome message when format is selected
                clearWelcomeMessage();
                
                // Show filter section
                filterSection.style.display = 'flex';
                
                // Show/hide course lists based on format
                if (selectedFormat === 'online') {
                    onlineCourses.style.display = 'flex';
                    onlineCourses.style.flexDirection = 'column';
                    praesenzCourses.style.display = 'none';
                    updateFormatFilter('online');
                } else if (selectedFormat === 'praesenz') {
                    onlineCourses.style.display = 'none';
                    praesenzCourses.style.display = 'flex';
                    praesenzCourses.style.flexDirection = 'column';
                    updateFormatFilter('praesenz');
                } else if (selectedFormat === 'alle') {
                    onlineCourses.style.display = 'flex';
                    onlineCourses.style.flexDirection = 'column';
                    praesenzCourses.style.display = 'flex';
                    praesenzCourses.style.flexDirection = 'column';
                    updateFormatFilter('alle');
                }
                
                // Update courses display
                displayCourses();
            }
        });
    });
    
    // Filter Event Listeners
    const formatFilter = document.getElementById('format-filter');
    const digcompeuFilter = document.getElementById('digcompedu-filter');
    const providerFilter = document.getElementById('provider-filter');
    const searchBtn = document.querySelector('.search-btn');
    
    formatFilter.addEventListener('change', function() {
        currentFilters.courseFormat = this.value;
        displayCourses();
    });
    
    digcompeuFilter.addEventListener('change', function() {
        currentFilters.digcompedu = this.value;
        displayCourses();
    });
    
    providerFilter.addEventListener('change', function() {
        currentFilters.provider = this.value;
        displayCourses();
    });
    
    searchInput.addEventListener('input', function() {
        currentFilters.searchTerm = this.value.toLowerCase();
        
        // If there's a search term, show results regardless of format selection
        if (this.value.trim() !== '') {
            clearWelcomeMessage();
            // Clear existing headers before showing results
            const existingHeaders = document.querySelectorAll('h2[data-section-header]');
            existingHeaders.forEach(header => header.remove());
            
            // If no format is selected, automatically show all results
            if (currentFilters.format === 'none') {
                // Show both containers for search results
                onlineCourses.style.display = 'flex';
                onlineCourses.style.flexDirection = 'column';
                praesenzCourses.style.display = 'flex';
                praesenzCourses.style.flexDirection = 'column';
                displayAllCourses();
            } else if (currentFilters.format === 'alle') {
                displayAllCourses();
            } else {
                displayCourses();
            }
        } else if (currentFilters.format === 'none') {
            // If search is cleared and no format selected, show welcome message
            showWelcomeMessage();
        } else {
            // If search is cleared but format is selected, show filtered courses
            displayCourses();
        }
    });
    
    searchBtn.addEventListener('click', function() {
        if (searchInput.value.trim() !== '') {
            clearWelcomeMessage();
            if (currentFilters.format === 'none') {
                // Show both containers for search results
                const onlineCourses = document.getElementById('online-courses');
                const praesenzCourses = document.getElementById('praesenz-courses');
                onlineCourses.style.display = 'flex';
                onlineCourses.style.flexDirection = 'column';
                praesenzCourses.style.display = 'flex';
                praesenzCourses.style.flexDirection = 'column';
                displayAllCourses();
            } else if (currentFilters.format === 'alle') {
                displayAllCourses();
            } else {
                displayCourses();
            }
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim() !== '') {
            clearWelcomeMessage();
            if (currentFilters.format === 'none') {
                // Show both containers for search results
                const onlineCourses = document.getElementById('online-courses');
                const praesenzCourses = document.getElementById('praesenz-courses');
                onlineCourses.style.display = 'flex';
                onlineCourses.style.flexDirection = 'column';
                praesenzCourses.style.display = 'flex';
                praesenzCourses.style.flexDirection = 'column';
                displayAllCourses();
            } else if (currentFilters.format === 'alle') {
                displayAllCourses();
            } else {
                displayCourses();
            }
        }
    });
    
    // News Cards werden jetzt über onclick in HTML gehandhabt
    
    // Meine Kurse Button - wird jetzt über onclick in HTML gehandhabt
    
    // Keine komplexe Kontrast-Logik mehr nötig - floating buttons haben immer weißen Hintergrund!
});

// Filter zurücksetzen
function resetAllFilters() {
    currentFilters.courseFormat = '';
    currentFilters.digcompedu = '';
    currentFilters.subject = '';
    currentFilters.provider = '';
    
    // Filter-Selects zurücksetzen
    document.getElementById('format-filter').value = '';
    document.getElementById('digcompedu-filter').value = '';
    document.getElementById('provider-filter').value = '';
}

// Update Format Filter Options based on selected format
function updateFormatFilter(selectedFormat) {
    const formatFilter = document.getElementById('format-filter');
    const formatLabel = document.getElementById('format-label');
    const providerGroup = document.getElementById('provider-group');
    
    // Reset filter values (aber nicht bei ALLE, da dort beide Typen sichtbar sind)
    if (selectedFormat !== 'alle') {
        currentFilters.courseFormat = '';
        currentFilters.subject = '';
        currentFilters.provider = '';
    }
    
    if (selectedFormat === 'online') {
        formatLabel.textContent = 'Format:';
        formatFilter.innerHTML = `
            <option value="">Alle Formate</option>
            <option value="slk">SLK</option>
            <option value="mos">MOS</option>
            <option value="blended">Blended</option>
            <option value="esession">eSession</option>
        `;
        providerGroup.style.display = 'none';
    } else if (selectedFormat === 'praesenz') {
        formatLabel.textContent = 'Fach:';
        formatFilter.innerHTML = `
            <option value="">Alle Fächer</option>
            <option value="mint">MINT</option>
            <option value="fremdsprachen">Fremdsprachen</option>
            <option value="musik">Musik</option>
            <option value="kunst">Kunst</option>
        `;
        providerGroup.style.display = 'flex';
    } else if (selectedFormat === 'alle') {
        formatLabel.textContent = 'Typ:';
        formatFilter.innerHTML = `
            <option value="">Alle Typen</option>
            <option value="online">Online-Kurse</option>
            <option value="praesenz">Präsenz-Kurse</option>
        `;
        providerGroup.style.display = 'flex';
    }
}

// Show themes section when no format selected
function showWelcomeMessage() {
    const onlineContainer = document.getElementById('online-courses');
    const praesenzContainer = document.getElementById('praesenz-courses');
    const themesHeader = document.getElementById('themes-header');
    
    // Clear existing headers
    const existingHeaders = document.querySelectorAll('h2[data-section-header]');
    existingHeaders.forEach(header => header.remove());
    
    onlineContainer.style.display = 'block';
    praesenzContainer.style.display = 'none';
    if (themesHeader) themesHeader.style.display = 'block';
    
    // Use the themes HTML from themes.js
    onlineContainer.innerHTML = getThemesHTML();
}

// Clear themes section
function clearWelcomeMessage() {
    const themesHeader = document.getElementById('themes-header');
    if (themesHeader) themesHeader.style.display = 'none';
}

// Display all courses initially
function displayAllCourses() {
    const onlineContainer = document.getElementById('online-courses');
    const praesenzContainer = document.getElementById('praesenz-courses');
    
    // Show both containers as column layout
    onlineContainer.style.display = 'flex';
    onlineContainer.style.flexDirection = 'column';
    praesenzContainer.style.display = 'flex';
    praesenzContainer.style.flexDirection = 'column';
    
    // Add section headers
    const onlineHeader = document.createElement('h2');
    onlineHeader.textContent = 'Online-Fortbildungen';
    onlineHeader.style.marginBottom = '1rem';
    onlineHeader.style.color = '#007bff';
    onlineHeader.style.borderBottom = '2px solid #007bff';
    onlineHeader.style.paddingBottom = '0.5rem';
    
    const praesenzHeader = document.createElement('h2');
    praesenzHeader.textContent = 'Präsenz-Fortbildungen';
    praesenzHeader.style.marginBottom = '1rem';
    praesenzHeader.style.marginTop = '2rem';
    praesenzHeader.style.color = '#28a745';
    praesenzHeader.style.borderBottom = '2px solid #28a745';
    praesenzHeader.style.paddingBottom = '0.5rem';
    
    // Clear existing headers if any
    const existingHeaders = document.querySelectorAll('h2[data-section-header]');
    existingHeaders.forEach(header => header.remove());
    
    // Add headers
    onlineHeader.setAttribute('data-section-header', 'true');
    praesenzHeader.setAttribute('data-section-header', 'true');
    onlineContainer.parentElement.insertBefore(onlineHeader, onlineContainer);
    praesenzContainer.parentElement.insertBefore(praesenzHeader, praesenzContainer);
    
    // Display online courses
    displayCoursesInContainer(coursesData.online, onlineContainer, 'online');
    
    // Display praesenz courses  
    displayCoursesInContainer(coursesData.praesenz, praesenzContainer, 'praesenz');
    
    applyAnimationsOnce();
}

// Display Courses based on current filters
function displayCourses() {
    // Clear any existing section headers first
    const existingHeaders = document.querySelectorAll('h2[data-section-header]');
    existingHeaders.forEach(header => header.remove());
    
    if (currentFilters.format === 'alle') {
        displayAllCourses();
        return;
    }
    
    if (currentFilters.format === 'none') {
        showWelcomeMessage();
        return;
    }
    
    const currentCourses = coursesData[currentFilters.format];
    const container = document.getElementById(currentFilters.format + '-courses');
    
    // Filter courses
    let filteredCourses = currentCourses.filter(course => {
        let matches = true;
        
        // Format/Subject filter
        if (currentFilters.format === 'online') {
            if (currentFilters.courseFormat && course.format !== currentFilters.courseFormat) {
                matches = false;
            }
        } else if (currentFilters.format === 'praesenz') {
            if (currentFilters.courseFormat && course.subject !== currentFilters.courseFormat) {
                matches = false;
            }
        } else if (currentFilters.format === 'alle') {
            // Bei ALLE: Filter nach Kurstyp (online/praesenz)
            if (currentFilters.courseFormat === 'online' && !coursesData.online.includes(course)) {
                matches = false;
            } else if (currentFilters.courseFormat === 'praesenz' && !coursesData.praesenz.includes(course)) {
                matches = false;
            }
        }
        
        // DigCompEdu filter
        if (currentFilters.digcompedu && course.digcompedu !== currentFilters.digcompedu) {
            matches = false;
        }
        
        // Provider filter (only for Präsenz)
        if (currentFilters.format === 'praesenz' && currentFilters.provider && course.provider !== currentFilters.provider) {
            matches = false;
        }
        
        // Search term filter
        if (currentFilters.searchTerm) {
            const searchIn = (course.title + ' ' + course.description).toLowerCase();
            if (!searchIn.includes(currentFilters.searchTerm)) {
                matches = false;
            }
        }
        
        return matches;
    });
    
    // Generate HTML
    if (filteredCourses.length === 0) {
        container.innerHTML = `
            <div class="courses-empty">
                <h3>Keine Kurse gefunden</h3>
                <p>Versuchen Sie andere Filtereinstellungen oder eine andere Suche.</p>
            </div>
        `;
        return;
    }
    
    displayCoursesInContainer(filteredCourses, container, currentFilters.format);
    applyAnimationsOnce();
}

// Helper function to display courses in a specific container
function displayCoursesInContainer(courses, container, format) {
    if (courses.length === 0) {
        container.innerHTML = `
            <div class="courses-empty">
                <h3>Keine Kurse gefunden</h3>
                <p>Versuchen Sie andere Filtereinstellungen oder eine andere Suche.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = courses.map(course => {
        let metaHTML = '';
        
        if (format === 'online') {
            metaHTML = ``; // Keine Tags für Online-Formate
        } else {
            metaHTML = `
                <span class="course-tag format-${course.subject}">${subjectNames[course.subject]}</span>
                <span class="course-tag">${providerNames[course.provider]}</span>
            `;
        }
        
        const bookingButton = format === 'online' ? 
            `<button class="book-btn ${bookedCourses.has(course.id) ? 'booked' : ''}" 
                     onclick="toggleBooking(${course.id})" 
                     data-course-id="${course.id}">
                ${bookedCourses.has(course.id) ? 
                    (course.format === 'esession' ? 'Gebucht ✓' : 'Zum Kurs') : 'Jetzt Buchen'}
            </button>` : '';
            
        const praesenzBookingButton = format === 'praesenz' ? 
            `<button class="book-btn" onclick="alert('Anmeldung würde hier geöffnet werden')">
                Anmelden
            </button>` : '';
        
        return `
            <div class="course-item" data-course-id="${course.id}">
                <div class="course-header" onclick="toggleExpand(${course.id})">
                    <div class="course-main-info">
                        <div class="course-title">${course.title}</div>
                        <div class="course-meta-inline">
                            ${metaHTML}
                        </div>
                    </div>
                    <div class="course-actions">
                        <div class="course-format-badge">
                            ${format === 'online' ? 
                                `<div class="format-button format-${course.format}">${formatNames[course.format]}</div>` :
                                `<img src="${formatBadges.praesenz}" alt="Präsenz" class="course-badge-img">`
                            }
                        </div>
                        <button class="expand-toggle" onclick="event.stopPropagation(); toggleExpand(${course.id})">
                            Details <span class="expand-icon">▼</span>
                        </button>
                        ${bookingButton}
                    </div>
                </div>
                <div class="course-details">
                    <div class="course-description">${course.description}</div>
                    <div class="course-dates">${course.dates}</div>
                    ${format === 'praesenz' ? `<div class="course-booking">${praesenzBookingButton}</div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// Toggle Expand/Collapse for course details
function toggleExpand(courseId) {
    const courseItem = document.querySelector(`[data-course-id="${courseId}"].course-item`);
    if (courseItem) {
        courseItem.classList.toggle('expanded');
    }
}

// Toggle Booking Status
function toggleBooking(courseId) {
    event.stopPropagation(); // Prevent expanding when clicking button
    
    const button = document.querySelector(`[data-course-id="${courseId}"].book-btn`);
    const course = [...coursesData.online, ...coursesData.praesenz].find(c => c.id === courseId);
    
    if (bookedCourses.has(courseId)) {
        // Already booked - different behavior based on course format
        if (course.format === 'esession') {
            // eSession: just show booked status
            return;
        } else {
            // Other formats: go to course
            window.open('https://lernplattform.alp.dillingen.de/course/view.php?id=1117', '_blank');
        }
    } else {
        // Book the course
        bookedCourses.add(courseId);
        
        if (course.format === 'esession') {
            button.textContent = 'Gebucht ✓';
            button.classList.add('booked');
            button.style.cursor = 'default';
        } else {
            button.textContent = 'Zum Kurs';
            button.classList.add('booked');
        }
    }
}

// Modal öffnen Funktion
function openModal(modalFile) {
    // Verfügbare Bildschirmgröße ermitteln
    const screenWidth = window.screen.width;
    const screenHeight = window.screen.height;
    
    // Modal-Größe
    const modalWidth = 900;
    const modalHeight = 700;
    
    // Zentrierte Position berechnen
    const left = Math.max(0, (screenWidth - modalWidth) / 2);
    const top = Math.max(0, (screenHeight - modalHeight) / 2);
    
    window.open(
        modalFile, 
        '_blank', 
        `width=${modalWidth},height=${modalHeight},left=${left},top=${top},scrollbars=yes,resizable=yes,menubar=no,toolbar=no,status=no,location=no`
    );
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply animations only once after courses are displayed
let animationsApplied = false;

// Modified displayCourses function will call this
function applyAnimationsOnce() {
    // Remove scroll animations completely to make lists static
    return;
}

// Show themes section when no format selected
function showWelcomeMessage() {
    const onlineContainer = document.getElementById('online-courses');
    const praesenzContainer = document.getElementById('praesenz-courses');
    const themesHeader = document.getElementById('themes-header');
    
    // Clear existing headers
    const existingHeaders = document.querySelectorAll('h2[data-section-header]');
    existingHeaders.forEach(header => header.remove());
    
    onlineContainer.style.display = 'block';
    praesenzContainer.style.display = 'none';
    if (themesHeader) themesHeader.style.display = 'block';
    
    // Use the themes HTML from themes.js
    onlineContainer.innerHTML = getThemesHTML();
}

// Clear themes section
function clearWelcomeMessage() {
    const themesHeader = document.getElementById('themes-header');
    if (themesHeader) themesHeader.style.display = 'none';
}