// Themenseiten Funktionalität für FIBS Portal
// Ausgelagert für bessere Wartbarkeit

// Themenseiten Carousel Navigation
function scrollThemeCarousel(category, direction) {
    const track = document.getElementById(category + '-track');
    const cardWidth = 200 + 16; // Card width + gap
    const scrollAmount = cardWidth * 2; // Scroll 2 cards at a time
    
    track.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Open Theme Page
function openThemePage(theme) {
    const themePages = {
        'ki-unterricht': 'modals/ki-unterricht.html',
        'mathematik-digital': 'modals/mathematik-digital.html',
        'lehrergesundheit': 'modals/lehrergesundheit.html'
    };
    
    if (themePages[theme]) {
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
            themePages[theme], 
            '_blank', 
            `width=${modalWidth},height=${modalHeight},left=${left},top=${top},scrollbars=yes,resizable=yes,menubar=no,toolbar=no,status=no,location=no`
        );
    } else {
        alert('Themenseite "' + theme + '" wird in Kürze verfügbar sein.');
    }
}

// Themenseiten HTML Template
function getThemesHTML() {
    return `
        <div class="themes-section">
            <div class="themes-container">
            <!-- Neu hinzugefügt -->
            <div class="theme-category">
                <div class="category-header">
                    <span class="category-icon">✨</span>
                    <h3 class="category-title">Neu</h3>
                </div>
                <div class="theme-carousel-container">
                    <button class="theme-carousel-nav prev" onclick="scrollThemeCarousel('new', -1)">❮</button>
                    <div class="theme-carousel-track" id="new-track">
                        <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                            <div class="theme-card-image">
                                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop" alt="Medienkompetenz">
                            </div>
                            <div class="theme-card-content">
                                <h4 class="theme-card-title">Medienkompetenz</h4>
                            </div>
                        </div>
                        
                        <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                            <div class="theme-card-image">
                                <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=200&fit=crop" alt="Lehrergesundheit">
                            </div>
                            <div class="theme-card-content">
                                <h4 class="theme-card-title">Lehrergesundheit</h4>
                            </div>
                        </div>
                        
                        <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                            <div class="theme-card-image">
                                <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=200&fit=crop" alt="Robotik">
                            </div>
                            <div class="theme-card-content">
                                <h4 class="theme-card-title">Robotik in der Schule</h4>
                            </div>
                        </div>
                        
                        <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                            <div class="theme-card-image">
                                <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=200&fit=crop" alt="Englisch digital">
                            </div>
                            <div class="theme-card-content">
                                <h4 class="theme-card-title">Englisch digital</h4>
                            </div>
                        </div>
                        
                        <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                            <div class="theme-card-image">
                                <img src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=200&fit=crop" alt="Radfahren">
                            </div>
                            <div class="theme-card-content">
                                <h4 class="theme-card-title">Bewegung & Sport</h4>
                            </div>
                        </div>
                        
                        <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                            <div class="theme-card-image">
                                <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop" alt="Schulleitung">
                            </div>
                            <div class="theme-card-content">
                                <h4 class="theme-card-title">Schulleitung</h4>
                            </div>
                        </div>
                        
                        <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                            <div class="theme-card-image">
                                <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=200&fit=crop" alt="Ernährung">
                            </div>
                            <div class="theme-card-content">
                                <h4 class="theme-card-title">Ernährung & Gesundheit</h4>
                            </div>
                        </div>
                    </div>
                    <button class="theme-carousel-nav next" onclick="scrollThemeCarousel('new', 1)">❯</button>
                </div>
            </div>
            
            <!-- Alle Themenwelten Button -->
            <div class="show-all-themes">
                <button class="show-all-btn" onclick="showAllThemes()">Alle Themenwelten entdecken <span class="expand-arrow">▼</span></button>
            </div>
            </div>
        </div>
    `;
}

// Zusätzliche Kategorien für "Alle Themenwelten" 
function getAdditionalThemesHTML() {
    return `
        <!-- Im Trend -->
        <div class="theme-category new-category" style="opacity: 0; transform: translateY(20px);">
            <div class="category-header">
                <span class="category-icon">🔥</span>
                <h3 class="category-title">Im Trend</h3>
            </div>
            <div class="theme-carousel-container">
                <button class="theme-carousel-nav prev" onclick="scrollThemeCarousel('trending', -1)">❮</button>
                <div class="theme-carousel-track" id="trending-track">
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop" alt="KI im Unterricht">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">KI im Unterricht</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop" alt="Mathematik digital">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Mathematik digital</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=200&fit=crop" alt="Tablets in der Schule">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Tablets in der Schule</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop" alt="Online-Tools">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Kollaborative Tools</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=200&fit=crop" alt="DaZ Integration">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Deutsch als Zweitsprache</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop" alt="Medienkompetenz">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Medienkompetenz</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=200&fit=crop" alt="Blended Learning">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Blended Learning</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=200&fit=crop" alt="Digitaler Unterricht">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Digitaler Unterricht</h4>
                        </div>
                    </div>
                    
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop" alt="Datenanalyse">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Datenanalyse</h4>
                        </div>
                    </div>
                </div>
                <button class="theme-carousel-nav next" onclick="scrollThemeCarousel('trending', 1)">❯</button>
            </div>
        </div>
        
        <!-- MINT & Naturwissenschaften -->
        <div class="theme-category new-category" style="opacity: 0; transform: translateY(20px);">
            <div class="category-header">
                <span class="category-icon">🔬</span>
                <h3 class="category-title">MINT & Naturwissenschaften</h3>
            </div>
            <div class="theme-carousel-container">
                <button class="theme-carousel-nav prev" onclick="scrollThemeCarousel('mint', -1)">❮</button>
                <div class="theme-carousel-track" id="mint-track">
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop" alt="Mathematik digital">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Mathematik digital</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=200&fit=crop" alt="Experimente">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Experimente & Versuche</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=200&fit=crop" alt="Robotik">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Robotik in der Schule</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=200&fit=crop" alt="Physik">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Physik digital</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=200&fit=crop" alt="Chemie">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Chemie & Labor</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('matematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=400&h=200&fit=crop" alt="Biologie">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Biologie & Natur</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=400&h=200&fit=crop" alt="Informatik">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Informatik & Coding</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1562813733-b31f71025d54?w=400&h=200&fit=crop" alt="3D Druck">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">3D-Druck & Making</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=400&h=200&fit=crop" alt="Statistik">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Statistik & Daten</h4>
                        </div>
                    </div>
                </div>
                <button class="theme-carousel-nav next" onclick="scrollThemeCarousel('mint', 1)">❯</button>
            </div>
        </div>
        
        <!-- Sprachen & Kommunikation -->
        <div class="theme-category new-category" style="opacity: 0; transform: translateY(20px);">
            <div class="category-header">
                <span class="category-icon">🗣️</span>
                <h3 class="category-title">Sprachen & Kommunikation</h3>
            </div>
            <div class="theme-carousel-container">
                <button class="theme-carousel-nav prev" onclick="scrollThemeCarousel('languages', -1)">❮</button>
                <div class="theme-carousel-track" id="languages-track">
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=200&fit=crop" alt="Englisch digital">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Englisch digital</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=200&fit=crop" alt="DaZ">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Deutsch als Zweitsprache</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=200&fit=crop" alt="Kommunikation">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Kommunikation & Rhetorik</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop" alt="Französisch">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Französisch digital</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=200&fit=crop" alt="Spanisch">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Spanisch interaktiv</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop" alt="Deutsch">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Deutsch & Literatur</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=200&fit=crop" alt="Latein">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Latein digital</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=200&fit=crop" alt="Präsentation">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Präsentationstechnik</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1586243287039-23fcc4e6e8e7?w=400&h=200&fit=crop" alt="Philosophie">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Philosophie & Ethik</h4>
                        </div>
                    </div>
                </div>
                <button class="theme-carousel-nav next" onclick="scrollThemeCarousel('languages', 1)">❯</button>
            </div>
        </div>
        
        <!-- Schulentwicklung & Führung -->
        <div class="theme-category new-category" style="opacity: 0; transform: translateY(20px);">
            <div class="category-header">
                <span class="category-icon">🏫</span>
                <h3 class="category-title">Schulentwicklung & Führung</h3>
            </div>
            <div class="theme-carousel-container">
                <button class="theme-carousel-nav prev" onclick="scrollThemeCarousel('leadership', -1)">❮</button>
                <div class="theme-carousel-track" id="leadership-track">
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop" alt="Schulleitung">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Schulleitung & Management</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=200&fit=crop" alt="Qualitätsentwicklung">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Qualitätsentwicklung</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=200&fit=crop" alt="Digitale Transformation">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Digitale Transformation</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop" alt="Personalführung">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Personalführung</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop" alt="Projektmanagement">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Projektmanagement</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=200&fit=crop" alt="Budgetplanung">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Budgetplanung</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('lehrergesundheit')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=200&fit=crop" alt="Teambuilding">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Teambuilding</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('mathematik-digital')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=400&h=200&fit=crop" alt="Kommunikation">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Interne Kommunikation</h4>
                        </div>
                    </div>
                    <div class="theme-card" onclick="openThemePage('ki-unterricht')">
                        <div class="theme-card-image">
                            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop" alt="Innovation">
                        </div>
                        <div class="theme-card-content">
                            <h4 class="theme-card-title">Innovation & Change</h4>
                        </div>
                    </div>
                </div>
                <button class="theme-carousel-nav next" onclick="scrollThemeCarousel('leadership', 1)">❯</button>
            </div>
        </div>
    `;
}

// Show All Themes mit Animation
function showAllThemes() {
    const button = document.querySelector('.show-all-btn');
    const themesContainer = document.querySelector('.themes-section');
    
    // Button Text ändern und deaktivieren
    button.textContent = 'Lädt weitere Themenwelten...';
    button.disabled = true;
    
    // Nach kurzer Verzögerung neue Kategorien hinzufügen
    setTimeout(() => {
        const additionalThemes = getAdditionalThemesHTML();
        
        // Neue Kategorien vor dem Button einfügen
        const showAllSection = document.querySelector('.show-all-themes');
        showAllSection.insertAdjacentHTML('beforebegin', additionalThemes);
        
        // Button durch Schließ-Button ersetzen
        showAllSection.innerHTML = '<button class="show-all-btn" onclick="hideAllThemes()">Themenwelten schließen <span class="expand-arrow">▲</span></button>';
        
        // Animationen starten
        const newCategories = document.querySelectorAll('.new-category');
        newCategories.forEach((category, index) => {
            setTimeout(() => {
                category.style.transition = 'all 0.6s ease';
                category.style.opacity = '1';
                category.style.transform = 'translateY(0)';
            }, index * 200);
        });
        
    }, 500);
}

// Hide All Themes
function hideAllThemes() {
    const newCategories = document.querySelectorAll('.new-category');
    const showAllSection = document.querySelector('.show-all-themes');
    
    // Animationen rückwärts
    newCategories.forEach((category, index) => {
        setTimeout(() => {
            category.style.transition = 'all 0.4s ease';
            category.style.opacity = '0';
            category.style.transform = 'translateY(20px)';
        }, index * 100);
    });
    
    // Nach den Animationen entfernen
    setTimeout(() => {
        newCategories.forEach(category => category.remove());
        
        // Button zurück zum ursprünglichen Zustand
        showAllSection.innerHTML = '<button class="show-all-btn" onclick="showAllThemes()">Alle Themenwelten entdecken <span class="expand-arrow">▼</span></button>';
    }, newCategories.length * 100 + 400);
}
