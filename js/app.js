/* ========================================
   Futbol İstatistik Takip - Ana JavaScript
   ======================================== */

// ========================================
// Veri Yapıları ve Sabitler
// ========================================

const STATS_LIST = [
    { id: 'top_carpma', name: 'Top Çarpma', aliases: ['top çarpma', 'çarpma'] },
    { id: 'ikili_mucadele_kazanma', name: 'İkili Mücadele Kazanma', aliases: ['ikili kazanma', 'mücadele kazanma'] },
    { id: 'ikili_mucadele_kaybetme', name: 'İkili Mücadele Kaybetme', aliases: ['ikili kaybetme', 'mücadele kaybetme'] },
    { id: 'top_kesme', name: 'Top Kesme', aliases: ['top kesme', 'kesme'] },
    { id: 'kontrolde_top_kaybi', name: 'Kontrolde Top Kaybı', aliases: ['kontrol kaybı', 'kontrolde kayıp'] },
    { id: 'pas_eksi', name: 'Pas (-)', aliases: ['pas eksi', 'kötü pas', 'hatalı pas'] },
    { id: 'pas_arti', name: 'Pas (+)', aliases: ['pas artı', 'iyi pas', 'başarılı pas'] },
    { id: 'kritik_pas_eksi', name: 'Kritik Pas (-)', aliases: ['kritik pas eksi', 'kötü kritik pas'] },
    { id: 'kritik_pas_arti', name: 'Kritik Pas (+)', aliases: ['kritik pas artı', 'iyi kritik pas'] },
    { id: 'orta_arti', name: 'Orta (+)', aliases: ['orta artı', 'iyi orta', 'başarılı orta'] },
    { id: 'orta_eksi', name: 'Orta (-)', aliases: ['orta eksi', 'kötü orta', 'hatalı orta'] },
    { id: 'asist', name: 'Asist', aliases: ['asist'] },
    { id: 'gol', name: 'Gol', aliases: ['gol'] },
    { id: 'ofsayt', name: 'Ofsayt', aliases: ['ofsayt'] },
    { id: 'dripling_basarili', name: 'Dripling Başarılı', aliases: ['dripling başarılı', 'başarılı dripling'] },
    { id: 'dripling_top_kaybi', name: 'Dripling ile Top Kaybı', aliases: ['dripling kaybı', 'dripling kayıp'] },
    { id: 'sut_arti', name: 'Şut (+)', aliases: ['şut artı', 'isabetli şut', 'iyi şut'] },
    { id: 'sut_eksi', name: 'Şut (-)', aliases: ['şut eksi', 'isabetsiz şut', 'kötü şut'] },
    { id: 'penalti_arti', name: 'Penaltı (+)', aliases: ['penaltı artı', 'penaltı gol'] },
    { id: 'penalti_eksi', name: 'Penaltı (-)', aliases: ['penaltı eksi', 'penaltı kaçırma'] },
    { id: 'uzaklastirma_arti', name: 'Uzaklaştırma (+)', aliases: ['uzaklaştırma artı', 'iyi uzaklaştırma'] },
    { id: 'uzaklastirma_eksi', name: 'Uzaklaştırma (-)', aliases: ['uzaklaştırma eksi', 'kötü uzaklaştırma'] },
    { id: 'faul_yapma', name: 'Faul Yapma', aliases: ['faul yapma', 'faul'] },
    { id: 'faul_alma', name: 'Faul Alma', aliases: ['faul alma', 'faul kazanma'] },
    { id: 'sari_kart', name: 'Sarı Kart', aliases: ['sarı kart', 'sarı'] },
    { id: 'kirmizi_kart', name: 'Kırmızı Kart', aliases: ['kırmızı kart', 'kırmızı'] },
    { id: 'top_calma', name: 'Top Çalma', aliases: ['top çalma', 'çalma'] },
    { id: 'blok', name: 'Blok', aliases: ['blok'] },
    { id: 'kaleci_cikis', name: 'Kaleci Çıkış', aliases: ['kaleci çıkış', 'çıkış'] },
    { id: 'gol_yeme', name: 'Gol Yeme', aliases: ['gol yeme', 'yediği gol'] },
    { id: 'kurtaris', name: 'Kurtarış', aliases: ['kurtarış', 'save'] },
    { id: 'penalti_kurtaris', name: 'Penaltı Kurtarış', aliases: ['penaltı kurtarış'] },
    { id: 'penalti_yeme', name: 'Penaltı Yeme', aliases: ['penaltı yeme'] }
];

// Olumlu kullanım istatistikleri
const POSITIVE_STATS = [
    'kritik_pas_arti', 'asist', 'orta_arti', 'pas_arti', 'gol',
    'sut_arti', 'penalti_arti', 'uzaklastirma_arti', 'faul_alma'
];

// Olumsuz kullanım istatistikleri
const NEGATIVE_STATS = [
    'kontrolde_top_kaybi', 'pas_eksi', 'kritik_pas_eksi',
    'orta_eksi', 'ofsayt', 'dripling_top_kaybi',
    'sut_eksi', 'penalti_eksi'
];

// Varsayılan kadro
const DEFAULT_ROSTER = [
    { name: 'Kaan', position: 'Kaleci', number: 1 },
    { name: 'Alkan', position: 'Savunma', number: 2 },
    { name: 'Ozzy', position: 'Savunma', number: 4 },
    { name: 'Ulaş', position: 'Ortasaha', number: 5 },
    { name: 'Emre Akgül', position: 'Ortasaha', number: 6 },
    { name: 'Mustafa', position: 'Ortasaha', number: 7 },
    { name: 'Necdet', position: 'Ortasaha', number: 8 },
    { name: 'Emir', position: 'Ortasaha', number: 10 },
    { name: 'Mert Fırat', position: 'Savunma', number: 13 },
    { name: 'Tuğkan', position: 'Ortasaha', number: 15 },
    { name: 'Batuhan', position: 'Ortasaha', number: 17 },
    { name: 'Erol', position: 'Forvet', number: 18 },
    { name: 'Yalçın', position: 'Ortasaha', number: 19 },
    { name: 'Onur', position: 'Ortasaha', number: 20 },
    { name: 'Enver', position: 'Forvet', number: 24 },
    { name: 'Uysal', position: 'Ortasaha', number: 25 },
    { name: 'Ali', position: 'Savunma', number: 30 },
    { name: 'Bahadır', position: 'Ortasaha', number: 34 },
    { name: 'Yağız', position: 'Ortasaha', number: 35 },
    { name: 'Türker', position: 'Ortasaha', number: 36 },
    { name: 'Barış Çakır', position: 'Forvet', number: 37 },
    { name: 'Emre', position: 'Savunma', number: 42 },
    { name: 'Kemal', position: 'Ortasaha', number: 45 },
    { name: 'Yusuf', position: 'Savunma', number: 61 },
    { name: 'Özcan', position: 'Savunma', number: 68 },
    { name: 'Mert Güvenç', position: 'Ortasaha', number: 79 },
    { name: 'Aykut', position: 'Kaleci', number: 80 },
    { name: 'Çağlar', position: 'Savunma', number: 85 },
    { name: 'Barış Şensoy', position: 'Forvet', number: 88 },
    { name: 'Haluk', position: 'Ortasaha', number: 90 }
];

// ========================================
// LocalStorage İşlemleri
// ========================================

const STORAGE_KEYS = {
    THEME: 'futbol_theme',
    ROSTER: 'futbol_roster',
    MATCHES: 'futbol_matches',
    CURRENT_MATCH: 'futbol_current_match'
};

function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Storage kayıt hatası:', e);
    }
}

function loadFromStorage(key, defaultValue = null) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
        console.error('Storage okuma hatası:', e);
        return defaultValue;
    }
}

// ========================================
// Tema İşlemleri
// ========================================

function initTheme() {
    const savedTheme = loadFromStorage(STORAGE_KEYS.THEME, 'dark');
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    saveToStorage(STORAGE_KEYS.THEME, newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
        btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    }
}

// ========================================
// Kadro İşlemleri
// ========================================

// Kadro versiyonu - kadro değiştiğinde bu sayıyı artır
const ROSTER_VERSION = 5;

function getRoster() {
    const savedVersion = loadFromStorage('futbol_roster_version', 0);
    let roster = loadFromStorage(STORAGE_KEYS.ROSTER);

    // Versiyon değiştiyse veya kadro boşsa, varsayılanı yükle
    if (savedVersion < ROSTER_VERSION || !roster || roster.length === 0) {
        roster = [...DEFAULT_ROSTER];
        saveToStorage(STORAGE_KEYS.ROSTER, roster);
        saveToStorage('futbol_roster_version', ROSTER_VERSION);
    }
    return roster;
}

function saveRoster(roster) {
    saveToStorage(STORAGE_KEYS.ROSTER, roster);
}

function addPlayerToRoster(name, position, number) {
    const roster = getRoster();
    const newPlayer = {
        name: name.trim(),
        position: position || 'Belirtilmemiş',
        number: number || roster.length
    };
    roster.push(newPlayer);
    saveRoster(roster);
    return roster;
}

function removePlayerFromRoster(playerName) {
    let roster = getRoster();
    roster = roster.filter(p => p.name !== playerName);
    saveRoster(roster);
    return roster;
}

function updatePlayerInRoster(oldName, newData) {
    const roster = getRoster();
    const index = roster.findIndex(p => p.name === oldName);
    if (index !== -1) {
        roster[index] = { ...roster[index], ...newData };
        saveRoster(roster);
    }
    return roster;
}

// ========================================
// Maç İşlemleri
// ========================================

function getMatches() {
    return loadFromStorage(STORAGE_KEYS.MATCHES, []);
}

function saveMatches(matches) {
    saveToStorage(STORAGE_KEYS.MATCHES, matches);
}

function createMatch(matchData) {
    const matches = getMatches();
    const newMatch = {
        id: Date.now(),
        date: matchData.date || new Date().toISOString().split('T')[0],
        opponent: matchData.opponent || '',
        score: matchData.score || '',
        players: matchData.players || [],
        stats: {},
        logs: [],
        createdAt: new Date().toISOString()
    };

    // Her oyuncu için boş stat objesi oluştur
    newMatch.players.forEach(player => {
        newMatch.stats[player.name] = {
            tb: 0 // Topla Buluşma (manuel giriş)
        };
        STATS_LIST.forEach(stat => {
            newMatch.stats[player.name][stat.id] = 0;
        });
    });

    matches.push(newMatch);
    saveMatches(matches);
    return newMatch;
}

function updateMatch(matchId, updates) {
    const matches = getMatches();
    const index = matches.findIndex(m => m.id === matchId);
    if (index !== -1) {
        matches[index] = { ...matches[index], ...updates };
        saveMatches(matches);
        return matches[index];
    }
    return null;
}

function deleteMatch(matchId) {
    let matches = getMatches();
    matches = matches.filter(m => m.id !== matchId);
    saveMatches(matches);
    return matches;
}

function getMatch(matchId) {
    const matches = getMatches();
    return matches.find(m => m.id === matchId);
}

// ========================================
// İstatistik Hesaplamaları
// ========================================

function calculatePlayerOLU(playerStats) {
    let oluPositive = 0;
    let oluNegative = 0;

    POSITIVE_STATS.forEach(statId => {
        oluPositive += playerStats[statId] || 0;
    });

    NEGATIVE_STATS.forEach(statId => {
        oluNegative += playerStats[statId] || 0;
    });

    return {
        positive: oluPositive,
        negative: oluNegative,
        total: oluPositive + oluNegative,
        tb: playerStats.tb || 0,
        fark: (playerStats.tb || 0) - (oluPositive + oluNegative)
    };
}

function getPlayerTotalStats(playerName) {
    const matches = getMatches();
    const totalStats = { matchCount: 0 };

    STATS_LIST.forEach(stat => {
        totalStats[stat.id] = 0;
    });
    totalStats.tb = 0;

    matches.forEach(match => {
        if (match.stats && match.stats[playerName]) {
            totalStats.matchCount++;
            const playerStats = match.stats[playerName];
            Object.keys(playerStats).forEach(key => {
                if (totalStats.hasOwnProperty(key)) {
                    totalStats[key] += playerStats[key];
                }
            });
        }
    });

    return totalStats;
}

// ========================================
// Skor İşleme
// ========================================

function parseScore(scoreStr) {
    if (!scoreStr || !scoreStr.includes('-')) return { home: null, away: null };
    const parts = scoreStr.split('-').map(s => s.trim());
    const home = parseInt(parts[0]);
    const away = parseInt(parts[1]);
    return {
        home: isNaN(home) ? null : home,
        away: isNaN(away) ? null : away
    };
}

function formatScore(home, away) {
    if (home === null || away === null) return '-';
    return `${home} - ${away}`;
}

// ========================================
// Türkçe Karakter Normalizasyonu
// ========================================

function normalizeText(text) {
    if (!text) return '';
    return text
        .toLowerCase()
        .replace(/ı/g, 'i')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .trim();
}

function findStatByAlias(input) {
    const normalized = normalizeText(input);
    for (const stat of STATS_LIST) {
        if (normalizeText(stat.name) === normalized) {
            return stat;
        }
        for (const alias of stat.aliases) {
            if (normalizeText(alias) === normalized) {
                return stat;
            }
        }
    }
    return null;
}

function findPlayerByName(players, input) {
    const normalized = normalizeText(input);
    return players.find(p => {
        const nameParts = normalizeText(p.name).split(' ');
        return nameParts.some(part => part === normalized) ||
               normalizeText(p.name) === normalized;
    });
}

// ========================================
// Speech Recognition (Sesli Giriş)
// ========================================

let recognition = null;
let isListening = false;

function initSpeechRecognition(onResult, onError) {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        console.warn('Speech Recognition desteklenmiyor');
        return null;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'tr-TR';

    recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript;
            }
        }
        if (finalTranscript && onResult) {
            onResult(finalTranscript);
        }
    };

    recognition.onerror = (event) => {
        console.error('Speech error:', event.error);
        if (onError) onError(event.error);
    };

    recognition.onend = () => {
        isListening = false;
        updateVoiceButtonState(false);
    };

    return recognition;
}

function toggleVoiceInput() {
    if (!recognition) return;

    if (isListening) {
        recognition.stop();
        isListening = false;
    } else {
        recognition.start();
        isListening = true;
    }
    updateVoiceButtonState(isListening);
}

function updateVoiceButtonState(listening) {
    const btn = document.querySelector('.voice-btn');
    const input = document.querySelector('.voice-input');

    if (btn) {
        btn.classList.toggle('active', listening);
        btn.innerHTML = listening ? '⏹️' : '🎤';
    }
    if (input) {
        input.classList.toggle('listening', listening);
    }
}

// ========================================
// Utility Functions
// ========================================

function formatDate(dateStr) {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function showNotification(message, type = 'info') {
    // Basit notification sistemi
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 10px;
        background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--accent-primary)'};
        color: white;
        font-weight: 500;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Initialization
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();

    // Tema toggle butonuna event listener ekle
    const themeBtn = document.querySelector('.theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }
});
