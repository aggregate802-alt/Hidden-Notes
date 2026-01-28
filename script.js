document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const shareBtn = document.getElementById('share-btn');
    const formatChips = document.querySelectorAll('.chip');
    const categoryCards = document.querySelectorAll('.card');
    const body = document.body;

    // State Variables
    let selectedFormat = 'all'; // Default
    let selectedCategory = '';

    // --- 1. Dark Mode Logic ---
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark 
            ? '<i class="fa-solid fa-sun"></i>' 
            : '<i class="fa-solid fa-moon"></i>';
    });

    // --- 2. Native Share Logic ---
    shareBtn.addEventListener('click', async () => {
        const shareData = {
            title: 'Hidden Notes',
            text: 'Find premium study materials for UPSC, NEET, and JEE with Hidden Notes!',
            url: window.location.href // Or your Play Store Link
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            // Fallback for desktop/unsupported browsers
            alert('Share this link: ' + window.location.href);
        }
    });

    // --- 3. Format Selection (Chips) ---
    formatChips.forEach(chip => {
        chip.addEventListener('click', () => {
            formatChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            selectedFormat = chip.getAttribute('data-format');
        });
    });

    // --- 4. Category Selection ---
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            if (card.classList.contains('selected')) {
                card.classList.remove('selected');
                selectedCategory = '';
            } else {
                categoryCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedCategory = card.getAttribute('data-cat');
                searchInput.focus();
            }
        });
    });

    // --- 5. Search Engine Logic ---
    const performSearch = () => {
        const query = searchInput.value.trim();
        
        if (!query && !selectedCategory) {
            // Shake animation or simple alert
            searchInput.style.border = "1px solid red";
            setTimeout(() => searchInput.style.border = "none", 2000);
            return;
        }

        // Construct Query
        let finalQuery = query;
        if (selectedCategory) finalQuery += ` ${selectedCategory} notes`;

        // Add Modifiers
        if (selectedFormat === 'pdf') {
            finalQuery += ' filetype:pdf';
        } else if (selectedFormat === 'drive') {
            finalQuery += ' site:drive.google.com';
        } else if (selectedFormat === 'handwritten') {
            finalQuery += ' handwritten notes';
        }

        // Open in new tab (Best for App wrappers to keep app open in background)
        const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(finalQuery)}`;
        window.open(googleUrl, '_blank');
    };

    searchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
});
