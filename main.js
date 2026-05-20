// public/js/main.js

const serverDataFallback = [
    { name: 'Hypixel', ip: 'mc.hypixel.net', games: 'BedWars, SkyWars, Duels', desc: 'O gigante mundial onde o BedWars se tornou lenda.' },
    { name: 'Mush MC', ip: 'mush.com.br', games: 'BedWars, HG, The Bridge', desc: 'A maior referência de PvP competitivo no Brasil.' },
    { name: 'Hylex', ip: 'hylex.gg', games: 'BedWars, Rankup, Survival', desc: 'Comunidade gigante e sistemas de jogo exclusivos.' },
    { name: 'KaizenMC', ip: 'kaizenmc.com.br', games: 'BedWars, KitPvP, Arena', desc: 'Focado em performance extrema e registro de hit perfeito.' },
    { name: 'BedWars Practice', ip: 'bwpractice.net', games: 'Techniques, MLG, Bridge', desc: 'O servidor definitivo para treinar antes do campeonato.' }
];

document.addEventListener('DOMContentLoaded', () => {
    loadServers();
    initScrollReveal();
});

async function loadServers() {
    const list = document.getElementById('server-list');
    
    try {
        // Tenta buscar do backend
        const res = await fetch('/api/servers');
        if (!res.ok) throw new Error();
        const data = await res.json();
        renderServers(data);
    } catch (e) {
        // Se o backend estiver desligado, usa o Fallback (Dados locais)
        console.warn("Backend não detectado. Carregando dados locais de segurança.");
        renderServers(serverDataFallback);
    }
}

function renderServers(data) {
    const list = document.getElementById('server-list');
    list.innerHTML = '';
    data.forEach(s => {
        const card = document.createElement('div');
        card.className = 'card reveal';
        card.innerHTML = `
            <i class="fas fa-server" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 10px;"></i>
            <h3>${s.name}</h3>
            <p><strong>IP:</strong> <span class="ip-tag">${s.ip}</span></p>
            <p style="font-size: 0.8rem; color: #777; margin: 10px 0;">${s.games}</p>
            <p>${s.desc}</p>
            <button onclick="copyIp('${s.ip}')" class="btn-small" style="border:none; cursor:pointer; width:100%;">Copiar IP</button>
        `;
        list.appendChild(card);
    });
}

function copyIp(ip) {
    navigator.clipboard.writeText(ip);
    alert('🔥 IP ' + ip + ' copiado! Abra o Minecraft e cole no Multiplayer.');
}

function initScrollReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) e.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 500);
}