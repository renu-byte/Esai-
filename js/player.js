// Audio player controls and utilities

/**
 * Initialize YouTube player
 * @param {string} videoId - YouTube video ID
 * @param {string} containerId - Container element ID
 */
function initYouTubePlayer(videoId, containerId) {
    // This function can be extended if using YouTube IFrame API
    // For now, we use direct embed URLs
    const container = document.getElementById(containerId);
    if (container) {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}`;
        iframe.width = '100%';
        iframe.height = '400';
        iframe.frameBorder = '0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        container.appendChild(iframe);
    }
}

/**
 * Extract YouTube video ID from URL
 * @param {string} url - YouTube URL
 * @returns {string|null} Video ID or null
 */
function extractYouTubeId(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

/**
 * Format lyrics for display
 * @param {string} lyrics - Raw lyrics text
 * @returns {string} Formatted HTML
 */
function formatLyrics(lyrics) {
    if (!lyrics) return '<p class="no-lyrics">Lyrics not available</p>';
    
    return lyrics.split('\n')
        .map(line => line.trim() ? `<p>${line}</p>` : '<br>')
        .join('');
}

/**
 * Scroll lyrics to current line (for future synchronization)
 * @param {number} lineIndex - Current line index
 */
function scrollToLyricLine(lineIndex) {
    const lyricsDisplay = document.getElementById('lyricsDisplay');
    if (lyricsDisplay) {
        const lines = lyricsDisplay.querySelectorAll('p');
        if (lines[lineIndex]) {
            lines[lineIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Highlight current line
            lines.forEach((line, index) => {
                line.classList.toggle('active', index === lineIndex);
            });
        }
    }
}

