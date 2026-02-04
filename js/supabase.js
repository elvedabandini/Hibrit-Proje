/* ========================================
   Supabase Client & Database Operations
   ======================================== */

// Supabase Configuration
const SUPABASE_URL = 'https://rgcquzbitiuwgngazrjn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJnY3F1emJpdGl1d2duZ2F6cmpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxNDMzNzksImV4cCI6MjA4NTcxOTM3OX0.fIKRRsS9qNjr8UZ2OosV3yYslTaqNwdo8Fs-moDuZZU';

// Supabase Client (CDN'den yüklenen)
let supabase = null;

// ========================================
// Initialization
// ========================================

async function initSupabase() {
    if (typeof window.supabase !== 'undefined') {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase bağlantısı kuruldu');
        return true;
    } else {
        console.warn('⚠️ Supabase SDK yüklenemedi, localStorage kullanılacak');
        return false;
    }
}

// ========================================
// Player Operations
// ========================================

async function getPlayersFromDB() {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('players')
        .select('*')
        .order('number', { ascending: true });

    if (error) {
        console.error('Oyuncu çekme hatası:', error);
        return null;
    }

    return data;
}

async function addPlayerToDB(player) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('players')
        .insert([{
            name: player.name,
            position: player.position,
            number: player.number
        }])
        .select()
        .single();

    if (error) {
        console.error('Oyuncu ekleme hatası:', error);
        return null;
    }

    return data;
}

async function updatePlayerInDB(id, updates) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('players')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

    if (error) {
        console.error('Oyuncu güncelleme hatası:', error);
        return null;
    }

    return data;
}

async function deletePlayerFromDB(id) {
    if (!supabase) return false;

    const { error } = await supabase
        .from('players')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Oyuncu silme hatası:', error);
        return false;
    }

    return true;
}

// ========================================
// Match Operations
// ========================================

async function createMatchInDB(matchData) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('matches')
        .insert([{
            date: matchData.date,
            opponent: matchData.opponent,
            score: matchData.score || '0-0',
            starting_eleven: matchData.startingEleven || [],
            substitutions: matchData.substitutions || [],
            player_minutes: matchData.playerMinutes || {}
        }])
        .select()
        .single();

    if (error) {
        console.error('Maç oluşturma hatası:', error);
        return null;
    }

    // Maç oyuncularını ekle
    if (matchData.players && matchData.players.length > 0) {
        const matchPlayers = matchData.players.map(p => ({
            match_id: data.id,
            player_name: p.name
        }));

        await supabase.from('match_players').insert(matchPlayers);
    }

    return data;
}

async function getMatchFromDB(matchId) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('matches')
        .select('*')
        .eq('id', matchId)
        .single();

    if (error) {
        console.error('Maç çekme hatası:', error);
        return null;
    }

    return data;
}

async function getAllMatchesFromDB() {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('matches')
        .select('*')
        .order('date', { ascending: false });

    if (error) {
        console.error('Maçları çekme hatası:', error);
        return null;
    }

    return data;
}

async function updateMatchInDB(matchId, updates) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('matches')
        .update({
            ...updates,
            updated_at: new Date().toISOString()
        })
        .eq('id', matchId)
        .select()
        .single();

    if (error) {
        console.error('Maç güncelleme hatası:', error);
        return null;
    }

    return data;
}

async function deleteMatchFromDB(matchId) {
    if (!supabase) return false;

    const { error } = await supabase
        .from('matches')
        .delete()
        .eq('id', matchId);

    if (error) {
        console.error('Maç silme hatası:', error);
        return false;
    }

    return true;
}

// ========================================
// Stats Operations
// ========================================

async function getMatchStatsFromDB(matchId) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('match_stats')
        .select('*')
        .eq('match_id', matchId);

    if (error) {
        console.error('İstatistik çekme hatası:', error);
        return null;
    }

    // Oyuncu bazlı objeye dönüştür
    const stats = {};
    data.forEach(row => {
        if (!stats[row.player_name]) {
            stats[row.player_name] = { tb: 0 };
        }
        stats[row.player_name][row.stat_type] = row.value;
    });

    return stats;
}

async function updateStatInDB(matchId, playerName, statType, value) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('match_stats')
        .upsert({
            match_id: matchId,
            player_name: playerName,
            stat_type: statType,
            value: value
        }, {
            onConflict: 'match_id,player_name,stat_type'
        })
        .select()
        .single();

    if (error) {
        console.error('İstatistik güncelleme hatası:', error);
        return null;
    }

    return data;
}

async function incrementStatInDB(matchId, playerName, statType, delta = 1) {
    if (!supabase) return null;

    // Önce mevcut değeri al
    const { data: existing } = await supabase
        .from('match_stats')
        .select('value')
        .eq('match_id', matchId)
        .eq('player_name', playerName)
        .eq('stat_type', statType)
        .single();

    const currentValue = existing ? existing.value : 0;
    const newValue = Math.max(0, currentValue + delta);

    return updateStatInDB(matchId, playerName, statType, newValue);
}

// ========================================
// Log Operations
// ========================================

async function addLogToDB(matchId, logData) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('match_logs')
        .insert([{
            match_id: matchId,
            minute: logData.minute,
            player_name: logData.player,
            stat_type: logData.stat
        }])
        .select()
        .single();

    if (error) {
        console.error('Log ekleme hatası:', error);
        return null;
    }

    return data;
}

async function getMatchLogsFromDB(matchId, limit = 50) {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('match_logs')
        .select('*')
        .eq('match_id', matchId)
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('Log çekme hatası:', error);
        return null;
    }

    return data;
}

// ========================================
// Current Match (Active Session)
// ========================================

async function saveCurrentMatchToDB(matchId, currentMinute, activePlayerName) {
    if (!supabase) return null;

    // Önce mevcut kayıtları temizle
    await supabase.from('current_match').delete().neq('id', 0);

    const { data, error } = await supabase
        .from('current_match')
        .insert([{
            match_id: matchId,
            current_minute: currentMinute,
            active_player: activePlayerName
        }])
        .select()
        .single();

    if (error) {
        console.error('Aktif maç kaydetme hatası:', error);
        return null;
    }

    return data;
}

async function getCurrentMatchFromDB() {
    if (!supabase) return null;

    const { data, error } = await supabase
        .from('current_match')
        .select('*')
        .order('updated_at', { ascending: false })
        .limit(1)
        .single();

    if (error && error.code !== 'PGRST116') { // No rows found hatası değilse
        console.error('Aktif maç çekme hatası:', error);
        return null;
    }

    return data;
}

async function clearCurrentMatchFromDB() {
    if (!supabase) return false;

    const { error } = await supabase
        .from('current_match')
        .delete()
        .neq('id', 0);

    if (error) {
        console.error('Aktif maç temizleme hatası:', error);
        return false;
    }

    return true;
}

// ========================================
// Hybrid Storage (Supabase + localStorage fallback)
// ========================================

const DB = {
    isOnline: false,

    async init() {
        this.isOnline = await initSupabase();
        return this.isOnline;
    },

    // Players
    async getPlayers() {
        if (this.isOnline) {
            const players = await getPlayersFromDB();
            if (players) {
                // localStorage'a da kaydet (offline erişim için)
                saveToStorage(STORAGE_KEYS.ROSTER, players);
                return players;
            }
        }
        return getRoster(); // localStorage fallback
    },

    async addPlayer(player) {
        if (this.isOnline) {
            const result = await addPlayerToDB(player);
            if (result) return result;
        }
        return addPlayerToRoster(player.name, player.position, player.number);
    },

    // Matches
    async createMatch(matchData) {
        if (this.isOnline) {
            const match = await createMatchInDB(matchData);
            if (match) {
                // Yerel kopyayı da güncelle
                const matches = getMatches();
                matches.push({ ...matchData, id: match.id });
                saveMatches(matches);
                return match;
            }
        }
        return createMatch(matchData);
    },

    async getMatches() {
        if (this.isOnline) {
            const matches = await getAllMatchesFromDB();
            if (matches) {
                saveMatches(matches);
                return matches;
            }
        }
        return getMatches();
    },

    async updateMatch(matchId, updates) {
        if (this.isOnline) {
            const result = await updateMatchInDB(matchId, updates);
            if (result) return result;
        }
        return updateMatch(matchId, updates);
    },

    async deleteMatch(matchId) {
        if (this.isOnline) {
            const success = await deleteMatchFromDB(matchId);
            if (success) {
                deleteMatch(matchId);
                return true;
            }
        }
        deleteMatch(matchId);
        return true;
    },

    // Stats
    async updateStat(matchId, playerName, statType, value) {
        if (this.isOnline) {
            await updateStatInDB(matchId, playerName, statType, value);
        }
        // localStorage her zaman güncellenir
    },

    async incrementStat(matchId, playerName, statType, delta = 1) {
        if (this.isOnline) {
            await incrementStatInDB(matchId, playerName, statType, delta);
        }
    },

    // Logs
    async addLog(matchId, logData) {
        if (this.isOnline) {
            await addLogToDB(matchId, logData);
        }
    },

    // Current Match
    async saveCurrentMatch(matchId, minute, playerName) {
        if (this.isOnline) {
            await saveCurrentMatchToDB(matchId, minute, playerName);
        }
    },

    async getCurrentMatch() {
        if (this.isOnline) {
            return await getCurrentMatchFromDB();
        }
        return loadFromStorage(STORAGE_KEYS.CURRENT_MATCH);
    },

    async clearCurrentMatch() {
        if (this.isOnline) {
            await clearCurrentMatchFromDB();
        }
        localStorage.removeItem(STORAGE_KEYS.CURRENT_MATCH);
    }
};

// Export for use
window.DB = DB;
