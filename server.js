const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let matchData = {
    active: false,
    teamA: { nazwa: 'Drużyna A', score: 0 },
    teamB: { nazwa: 'Drużyna B', score: 0 },
    timer: '0:00',
    period: 'Pierwsza połowa'
};

app.get('/api/match/status', (req, res) => {
    res.json(matchData);
});

app.post('/api/match/start', (req, res) => {
    const { teamA, teamB } = req.body;
    
    matchData = {
        active: true,
        teamA: { nazwa: teamA, score: 0 },
        teamB: { nazwa: teamB, score: 0 },
        timer: '0:00',
        period: 'Pierwsza połowa'
    };
    
    console.log(`[MECZ] START: ${teamA} vs ${teamB}`);
    res.json({ success: true });
});

app.post('/api/match/update', (req, res) => {
    const { teamAScore, teamBScore, timer, period } = req.body;
    
    if (teamAScore !== undefined) matchData.teamA.score = teamAScore;
    if (teamBScore !== undefined) matchData.teamB.score = teamBScore;
    if (timer) matchData.timer = timer;
    if (period) matchData.period = period;
    
    console.log(`[MECZ] ${matchData.teamA.nazwa || 'N/A'} ${matchData.teamA.score} - ${matchData.teamB.score} ${matchData.teamB.nazwa || 'N/A'} | ${matchData.timer}`);
    res.json({ success: true });
});

app.post('/api/match/end', (req, res) => {
    matchData.active = false;
    console.log(`[MECZ] KONIEC: ${matchData.teamA.nazwa} ${matchData.teamA.score} - ${matchData.teamB.score} ${matchData.teamB.nazwa}`);
    res.json({ success: true });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`[SERVER] Uruchomiony na porcie ${PORT}`);
    console.log(`[INFO] Jeśli używasz Replit, adres to: https://match-tracker-node.replit.dev`);
    console.log(`[INFO] Jeśli lokalnie: http://localhost:${PORT}`);
    console.log(`[API] GET  /api/match/status`);
    console.log(`[API] POST /api/match/start`);
    console.log(`[API] POST /api/match/update`);
    console.log(`[API] POST /api/match/end`);
});
