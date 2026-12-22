"use strict";

// ---------- maps ----------
// every map: w,h in tiles. rows 0-1 and the bottom row are wall, as are the side columns.
const HOUSE_MAPS = {
    STUDY: { name: 'THE STUDY', w: 16, h: 11, floor: ['#1f1a14', '#241e17'], wall: '#15110d', trim: '#7c5a3a', song: 'house_study',
        objs: [
            { t: 'portal', x: 7, y: 10, w: 2, h: 1, to: 'HALL', sx: 4, sy: 11 },
            { t: 'window', x: 1, y: 0, w: 2, h: 2, wi: 1 },
            { t: 'photo', x: 4, y: 0, w: 1, h: 2, solid: 1, act: 'photo', label: 'THE LODGERS' },
            { t: 'pc', x: 6, y: 0, w: 4, h: 2, solid: 1, act: 'pc', label: 'THE COMPUTER' },
            { t: 'lampst', x: 11, y: 0, w: 1, h: 2, solid: 1 },
            { t: 'window', x: 13, y: 0, w: 2, h: 2, wi: 2 },
            { t: 'rug', x: 4, y: 4, w: 8, h: 5 },
            { t: 'stool', x: 7, y: 2, w: 2, h: 1 },
            { t: 'coin', x: 2, y: 8, w: 1, h: 1, id: 'st1', amt: 40, label: 'COIN' },
            { t: 'scrap', x: 13, y: 8, w: 1, h: 1, id: 'ss1', k: 'CANDLE', label: 'CANDLE STUB' }] },
    HALL: { name: 'THE HALL', w: 22, h: 13, floor: ['#241a14', '#2a1f18'], wall: '#14110f', trim: '#7c5a3a', song: 'house_hall',
        objs: [
            { t: 'portal', x: 0, y: 6, w: 1, h: 2, to: 'ARCADE', sx: 20, sy: 6 },
            { t: 'portal', x: 21, y: 6, w: 1, h: 2, to: 'CORRIDOR', sx: 2, sy: 5 },
            { t: 'portal', x: 21, y: 9, w: 1, h: 2, to: 'LIBRARY', sx: 2, sy: 8 },
            { t: 'portal', x: 10, y: 12, w: 2, h: 1, to: 'CELLAR', sx: 10, sy: 3, lock: 'brassKey' },
            { t: 'portal', x: 4, y: 12, w: 2, h: 1, to: 'STUDY', sx: 7, sy: 9 },
            { t: 'portal', x: 0, y: 9, w: 1, h: 2, to: 'WRONG', sx: 17, sy: 7, cond: 'wrong' },
            { t: 'shelf', x: 1, y: 0, w: 2, h: 2, solid: 1, act: 'archive', label: 'THE ARCHIVE' },
            { t: 'window', x: 4, y: 0, w: 2, h: 2, wi: 0 },
            { t: 'stall', x: 7, y: 0, w: 3, h: 2, solid: 1, act: 'market', label: 'BLACK MARKET' },
            { t: 'board', x: 11, y: 0, w: 2, h: 2, solid: 1, act: 'board', label: 'CHORE BOARD' },
            { t: 'clock', x: 14, y: 0, w: 1, h: 2, solid: 1, act: 'clock', label: 'THE CLOCK' },
            { t: 'radio', x: 16, y: 0, w: 2, h: 2, solid: 1, act: 'radio', label: 'THE RADIO' },
            { t: 'mirror', x: 19, y: 0, w: 2, h: 2, solid: 1, act: 'mirror', label: 'MIRROR' },
            { t: 'table', x: 9, y: 6, w: 4, h: 3, solid: 1, act: 'table', label: 'SIT DOWN' },
            { t: 'vend', x: 1, y: 3, w: 2, h: 2, solid: 1, act: 'vend', label: 'VENDING MACHINE' },
            { t: 'bench', x: 18, y: 3, w: 3, h: 2, solid: 1, act: 'bench', label: 'WORKBENCH' },
            { t: 'piano', x: 2, y: 8, w: 3, h: 2, solid: 1, act: 'piano', label: 'THE PIANO' },
            { t: 'rug', x: 6, y: 4, w: 10, h: 7 },
            { t: 'phone', x: 16, y: 9, w: 1, h: 1, solid: 1, act: 'phone', label: 'THE TELEPHONE' },
            { t: 'coin', x: 3, y: 11, w: 1, h: 1, id: 'hall1', amt: 60, label: 'COIN' },
            { t: 'coin', x: 18, y: 11, w: 1, h: 1, id: 'hall2', amt: 90, label: 'COIN' },
            { t: 'scrap', x: 7, y: 11, w: 1, h: 1, id: 'hs1', k: 'CANDLE', label: 'CANDLE STUB' },
            { t: 'scrap', x: 16, y: 4, w: 1, h: 1, id: 'hs2', k: 'WIRE', label: 'COPPER WIRE' }] },
    ARCADE: { name: 'THE ARCADE', w: 22, h: 12, floor: ['#14122a', '#1a1738'], wall: '#0a0918', trim: '#38bdf8', song: 'house_arcade',
        objs: [
            { t: 'portal', x: 21, y: 6, w: 1, h: 2, to: 'HALL', sx: 1, sy: 7 },
            { t: 'cab', x: 2, y: 0, w: 2, h: 2, solid: 1, act: 'bj', label: 'BLACKJACK', c: '#22c55e' },
            { t: 'cab', x: 5, y: 0, w: 2, h: 2, solid: 1, act: 'slots', label: 'SLOTS', c: '#ef4444' },
            { t: 'cab', x: 8, y: 0, w: 2, h: 2, solid: 1, act: 'cups', label: 'CUPS', c: '#fbbf24' },
            { t: 'cab', x: 11, y: 0, w: 2, h: 2, solid: 1, act: 'hilo', label: 'HI-LO', c: '#38bdf8' },
            { t: 'claw', x: 14, y: 0, w: 3, h: 2, solid: 1, act: 'claw', label: 'CLAW MACHINE' },
            { t: 'jukebox', x: 18, y: 0, w: 2, h: 2, solid: 1, act: 'juke', label: 'JUKEBOX' },
            { t: 'npc', who: 'CUSTODIAN', x: 16, y: 7, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'coin', x: 3, y: 9, w: 1, h: 1, id: 'arc1', amt: 70, label: 'COIN' },
            { t: 'scrap', x: 9, y: 9, w: 1, h: 1, id: 'as2', k: 'TOOTH', label: 'LOOSE TOOTH' }] },
    CORRIDOR: { name: "DEALERS' ROW", w: 28, h: 11, floor: ['#2a0f14', '#32141a'], wall: '#12080a', trim: '#b45309', song: 'house_corridor',
        objs: [
            { t: 'portal', x: 0, y: 5, w: 1, h: 2, to: 'HALL', sx: 20, sy: 7 },
            { t: 'window', x: 6, y: 0, w: 2, h: 2, wi: 3 }, { t: 'window', x: 13, y: 0, w: 2, h: 2, wi: 4 }, { t: 'window', x: 21, y: 0, w: 2, h: 2, wi: 5 },
            { t: 'npc', who: 'SADISTIC', x: 4, y: 3, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'CALCULATING', x: 9, y: 3, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'UNPREDICTABLE', x: 14, y: 3, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'ANCIENT', x: 18, y: 3, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'ORACLE', x: 23, y: 3, w: 1, h: 1, solid: 1, act: 'fortune' },
            { t: 'npc', who: 'MIMIC', x: 5, y: 8, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'WARDEN', x: 12, y: 8, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'FIRST', x: 19, y: 8, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'coin', x: 25, y: 5, w: 1, h: 1, id: 'cor1', amt: 80, label: 'COIN' },
            { t: 'scrap', x: 15, y: 9, w: 1, h: 1, id: 'cs1', k: 'TOOTH', label: 'LOOSE TOOTH' },
            { t: 'scrap', x: 24, y: 8, w: 1, h: 1, id: 'cs2', k: 'CANDLE', label: 'CANDLE STUB' }] },
    LIBRARY: { name: 'THE LIBRARY', w: 18, h: 12, floor: ['#1a1410', '#21190f'], wall: '#0e0a07', trim: '#a16207', song: 'house_library',
        objs: [
            { t: 'portal', x: 0, y: 8, w: 1, h: 2, to: 'HALL', sx: 20, sy: 10 },
            { t: 'books', x: 1, y: 0, w: 2, h: 2, solid: 1, act: 'note', nid: 'n1', label: 'A BOOK' },
            { t: 'books', x: 3, y: 0, w: 2, h: 2, solid: 1, act: 'note', nid: 'n2', label: 'A BOOK' },
            { t: 'books', x: 5, y: 0, w: 2, h: 2, solid: 1, act: 'note', nid: 'n3', label: 'A BOOK' },
            { t: 'fire', x: 8, y: 0, w: 3, h: 2, solid: 1, act: 'rest', label: 'THE FIRE' },
            { t: 'books', x: 12, y: 0, w: 2, h: 2, solid: 1, act: 'note', nid: 'n4', label: 'A BOOK' },
            { t: 'books', x: 14, y: 0, w: 2, h: 2, solid: 1, act: 'note', nid: 'n5', label: 'A BOOK' },
            { t: 'desk', x: 12, y: 8, w: 3, h: 1, solid: 1, act: 'note', nid: 'n6', label: 'A LOOSE PAGE' },
            { t: 'chair', x: 8, y: 5, w: 2, h: 2, solid: 1, act: 'sit', label: 'THE ARMCHAIR' },
            { t: 'coin', x: 3, y: 9, w: 1, h: 1, id: 'lib1', amt: 75, label: 'COIN' },
            { t: 'scrap', x: 15, y: 5, w: 1, h: 1, id: 'ls1', k: 'CANDLE', label: 'CANDLE STUB' }] },
    CELLAR: { name: 'THE CELLAR', w: 20, h: 13, floor: ['#10151c', '#141b24'], wall: '#080a0e', trim: '#475569', dark: 1, song: 'house_cellar',
        objs: [
            { t: 'portal', x: 9, y: 1, w: 2, h: 1, to: 'HALL', sx: 10, sy: 11 },
            { t: 'npc', who: 'ARCHITECT', x: 9, y: 5, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'chest', x: 3, y: 8, w: 2, h: 1, solid: 1, act: 'chest', label: 'OLD CHEST' },
            { t: 'desk', x: 14, y: 8, w: 3, h: 1, solid: 1, act: 'ledger', label: 'THE LEDGER' },
            { t: 'npc', who: 'COLLECTOR', x: 3, y: 11, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'CONFESSOR', x: 7, y: 11, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'CLOCKWORK', x: 12, y: 11, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'HOST', x: 16, y: 11, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'scrawl', x: 5, y: 0, w: 4, h: 2, solid: 1, act: 'scrawl', label: 'THE WALL' },
            { t: 'torch', x: 4, y: 2, w: 1, h: 1, solid: 1 }, { t: 'torch', x: 15, y: 2, w: 1, h: 1, solid: 1 },
            { t: 'scrap', x: 17, y: 5, w: 1, h: 1, id: 'cl1', k: 'WIRE', label: 'COPPER WIRE' }] },
    WRONG: { name: 'THE HALL', w: 20, h: 13, floor: ['#1a1a1a', '#202020'], wall: '#0a0a0a', trim: '#e2e8f0', dark: 1, wrong: 1, song: 'house_wrong',
        objs: [
            { t: 'portal', x: 9, y: 12, w: 2, h: 1, to: 'HALL', sx: 1, sy: 10 },
            { t: 'npc', who: 'ECHO', x: 9, y: 5, w: 1, h: 1, solid: 1, act: 'talk' },
            { t: 'npc', who: 'STAND', x: 3, y: 4, w: 1, h: 1, solid: 1 }, { t: 'npc', who: 'STAND', x: 6, y: 8, w: 1, h: 1, solid: 1 },
            { t: 'npc', who: 'STAND', x: 13, y: 8, w: 1, h: 1, solid: 1 }, { t: 'npc', who: 'STAND', x: 16, y: 4, w: 1, h: 1, solid: 1 },
            { t: 'mirror', x: 8, y: 0, w: 4, h: 2, solid: 1, act: 'wmirror', label: 'THE OTHER MIRROR' }] }
};

// ---------- the people and what they say ----------
// piece k opens when: need 0 = always, 'beat' = you have beaten them (or won enough runs), 'cellar' = you own the Brass Key

const HOUSE_FOLK = {
    SADISTIC: { name: 'THE SADIST', coat: '#9f1239', trim: '#f43f5e', look: 'grin',
        pieces: [
            { need: 0, t: ['"Sit. Sit. You are shaking already."', '"People think I enjoy the pain. Backwards. I enjoy the moment just before it. The hand, hovering."'] },
            { need: 'beat', t: ['"You beat me. Good. Most people only make me hungrier."', '"A word, since you earned it: when I hold a Saw I am not bluffing. Make me spend it on a blank. Cuff me before I use it twice."'] },
            { need: 'beat', t: ['"I was a nurse once. Or a patient. The house keeps changing which."'] },
            { need: 'cellar', t: ['"Everyone below got one want. Mine was to be noticed."', '"Hurting people was the cheapest way I could afford."'] }] },
    CALCULATING: { name: 'THE CALCULATOR', coat: '#1e3a8a', trim: '#60a5fa', look: 'glass',
        pieces: [
            { need: 0, t: ['"Your odds are forty-one percent. Do not ask which odds."', '"I count every shell you have seen. It is not a hobby. It is a leash."'] },
            { need: 'beat', t: ['"My math only works on shells I can count. An Inverter ruins it. Use it when I am sure."', '"And if I am ahead, cuff me. A man who cannot act cannot calculate."'] },
            { need: 'beat', t: ['"I audited this house once. The books were perfect. They offered me a seat instead of a letter."'] },
            { need: 'cellar', t: ['"There is a number the Architect never shows you. How many guests ever left."', '"I know it. It is small enough to say with one hand."'] }] },
    UNPREDICTABLE: { name: 'THE MADMAN', coat: '#581c87', trim: '#c084fc', look: 'wild',
        pieces: [
            { need: 0, t: ['"Hee! Heads, tails, or the other one?"', '"Do not read me. I do not read me."'] },
            { need: 'beat', t: ['"Honest tip, because you made me laugh: I flip a coin every turn, but when the live shells run low even I get careful."', '"Count the chamber, not my face."'] },
            { need: 'beat', t: ['"I was not mad before. I was the only one counting backwards."'] },
            { need: 'cellar', t: ['"The Architect laughs at my jokes."', '"That is how I know he is real. Nobody else does."'] }] },
    ANCIENT: { name: 'THE ANCIENT', coat: '#44403c', trim: '#a8a29e', look: 'hood',
        pieces: [
            { need: 0, t: ['"You walk like someone expecting the floor to hold."', '"It does. That is the cruel part."'] },
            { need: 'beat', t: ['"I hit hardest early and I have a great deal of life. Bring Shields and Cigarettes."', '"Patience beats me. Speed never has."'] },
            { need: 'beat', t: ['"I counted the people. I stopped at one hundred and twelve."', '"Not because it was enough. Because I wanted to stop counting."'] },
            { need: 'cellar', t: ['"Before the house there was a table. Before the table, a man who wanted to be asked to sit."', '"He asked the Architect. That was the first mistake. The second was saying yes."'] }] },
    MIMIC: { name: 'THE MIMIC', coat: '#0e7490', trim: '#67e8f9', look: 'blank',
        pieces: [
            { need: 0, t: ['"Hello. Hello."', '(It says it the way you did, just now. Same pause.)'] },
            { need: 'beat', t: ['"I copy the last thing you used. So do not open with your best item."', '"Feed me something cheap first. Then spend what matters."'] },
            { need: 'beat', t: ['"I learned to talk by listening. You say please a lot."'] },
            { need: 'cellar', t: ['"The dealer before me left a mask on the chair."', '"I thought it was a face. It fit anyway."'] }] },
    WARDEN: { name: 'THE WARDEN', coat: '#14532d', trim: '#4ade80', look: 'cap',
        pieces: [
            { need: 0, t: ['"No talking."', '"... Ten seconds a turn. That is not a threat. That is a courtesy."'] },
            { need: 'beat', t: ['"Armor first, rounds later. Handcuffs make me lose a turn. I hate it."', '"So will you, if you forget them."'] },
            { need: 'beat', t: ['"I guard something. I forgot what. The door at the bottom of the hall says CELLAR."'] },
            { need: 'cellar', t: ['"The key is not sold for money. Marks are what the house keeps of you."', '"It is only fair you spend them before it does."'] }] },
    FIRST: { name: 'THE FIRST PLAYER', coat: '#e2e8f0', trim: '#fbbf24', look: 'gold',
        pieces: [
            { need: 0, t: ['"You are late. Not to the game. To this chair."', '"It is warm. Somebody was just here. You know who."'] },
            { need: 'beat', t: ['"You sat where I sat. That does not make you me."', '"It makes you the next place I can sit."'] },
            { need: 'beat', t: ['"I was the first to win. The prize was a longer evening."'] },
            { need: 'cellar', t: ['"He built the table because he was lonely. I was lonely too. I filled it."', '"Be kinder to the next one than we were to each other."'] }] },
    COLLECTOR: { name: 'THE COLLECTOR', coat: '#78350f', trim: '#fbbf24', look: 'cap',
        pieces: [
            { need: 0, t: ['"Mine now. Do not look so hurt. You were not using it."', '"Everything ends up in a drawer. Eventually that includes the drawer."'] },
            { need: 'beat', t: ['"I take what you hold most carelessly. Hold your best item loosely, and I will take that instead of the one you need."'] },
            { need: 'beat', t: ['"My first piece was a button. The rest is just a long way of saying I miss the coat."'] }] },
    CONFESSOR: { name: 'THE CONFESSOR', coat: '#312e81', trim: '#a5b4fc', look: 'hood',
        pieces: [
            { need: 0, t: ['"Tell me what you did. Say it out loud."', '"I forgive you. I always do. That is how I get you to talk."'] },
            { need: 'beat', t: ['"I trade in guilt, and guilt is only sanity in a nicer coat. Keep yours high before you sit with me."'] },
            { need: 'beat', t: ['"I have heard every sin in this building. Yours are the least original. That is why they sting."'] }] },
    CLOCKWORK: { name: 'THE CLOCKWORK', coat: '#374151', trim: '#9ca3af', look: 'glass',
        pieces: [
            { need: 0, t: ['"Tick. Tock. On time. Always on time."', '"You are running late. You have been late since the day you were born."'] },
            { need: 'beat', t: ['"My rhythm is a trap. The same turn order, every cycle. Break it once, with a Cuff, and I spend a full cycle recovering."'] },
            { need: 'beat', t: ['"I was built to keep one appointment. I do not remember with whom."'] }] },
    HOST: { name: 'THE HOST', coat: '#000000', trim: '#e2e8f0', look: 'blank',
        pieces: [
            { need: 0, t: ['"Welcome to the part we do not show."', '"Make yourself uncomfortable. It is the only way to feel at home."'] },
            { need: 'beat', t: ['"The house has a basement. I live in it. You paid to come down here, remember?"'] },
            { need: 'beat', t: ['"There is no third floor. I checked. I checked for a very long time."'] }] },
    ARCHITECT: { name: 'THE ARCHITECT', coat: '#111827', trim: '#38bdf8', look: 'back',
        pieces: [
            { need: 0, t: ['"You found the stair. Most people trip over it and blame the dark."', '"I do not deal. I draft. Every contract you sign is a rule I wanted to see you survive."'] },
            { need: 0, t: ['"Silence, Ascetic, Paranoia. Three small cruelties. Each pays a quarter more."', '"I put the pay in so you would sign. I put the cost in so you would remember."'] },
            { need: 0, t: ['"Three of them asked me to let them leave."', '"I asked them to deal one more hand. They have been dealing ever since."'] }] },
    ORACLE: { name: 'THE ORACLE', coat: '#4a044e', trim: '#f0abfc', look: 'hood',
        pieces: [
            { need: 0, t: ['"Sit. No, not there. That chair is for the one behind you."', '"I do not predict. I only say what the cards already agreed on."'] },
            { need: 0, t: ['"Everyone asks what is coming. Nobody asks what is already here."', '"Come back each day. The cards change their minds. I do not."'] },
            { need: 'beat', t: ['"You have beaten some of them. It shows in your shadow. It has gotten longer."'] }] },
    ECHO: { name: 'YOU', coat: '#0e7490', trim: '#38bdf8', look: 'blank', pieces: [
            { need: 0, t: ['"Do not turn around."', '"I have been here the whole time. I was only waiting for you to be quiet enough to hear me breathe."'] },
            { need: 0, t: ['"The ones in the Row are not real. I am not real. The only real thing in the house is the part of you that wants to stay."'] },
            { need: 0, t: ['"Go back. Go back before the door remembers it was a wall."'] }] },
    CUSTODIAN: { name: 'THE CUSTODIAN', coat: '#334155', trim: '#94a3b8', look: 'cap',
        pieces: [
            { need: 0, t: ['"Machines are on the left. Jukebox on the right. Do not feed the machines your last coin."', '"They remember. They always remember."'] },
            { need: 0, t: ['"The Slots like seven. The Cups like patience. The Blackjack table likes it when you stop at seventeen."', '"Hi-Lo likes nobody."'] },
            { need: 0, t: ['"Jukebox has more than it shows. If you ever buy a Night Tuner, check the radio. It has friends."'] }] }
};


function hsBeaten(k) { const be = meta.beaten || {}; return !!(be[k] || (k === 'SADISTIC' && (meta.wins || 0) >= 1) || (k === 'CALCULATING' && (meta.wins || 0) >= 2)); }
function hsVisible(k) {
    const be = meta.beaten || {}, w = meta.wins || 0, cs = meta.cineSeen || {};
    if (['SADISTIC', 'CALCULATING', 'UNPREDICTABLE'].includes(k)) return true;
    if (k === 'MIMIC' || k === 'WARDEN') return w >= 1 || !!be[k];
    if (k === 'ANCIENT') return !!be.ANCIENT || !!cs.boss_ancient;
    if (k === 'FIRST') return !!be.FIRST || !!cs.boss_first;
    if (['COLLECTOR', 'CONFESSOR', 'CLOCKWORK', 'HOST'].includes(k)) return !!be[k] || !!cs.underside_in || !!meta.trueEnd;
    return true;
}
function hsOpen(k, p) { return p.need === 0 || (p.need === 'beat' && hsBeaten(k)) || (p.need === 'cellar' && !!meta.brassKey); }
function hsTalkLines(k) {
    const f = HOUSE_FOLK[k], d = hsData(), n = d.talk[k] || 0;
    const ps = f.pieces;
    // next unread piece that is open; otherwise repeat a seen one
    for (let i = 0; i < ps.length; i++) if (i >= n && hsOpen(k, ps[i])) { d.talk[k] = i + 1; saveGame(); return { lines: ps[i].t, fresh: true }; }
    const locked = ps.find((p, i) => i >= n && !hsOpen(k, p));
    if (locked) {
        const hint = locked.need === 'beat' ? '(He has more to say. He will say it once you have beaten him at his own table.)'
                   : '(He lowers his voice. Something about a door at the bottom of the hall, and a key.)';
        return { lines: [hint], fresh: false };
    }
    const seen = ps.slice(0, Math.max(1, n));
    return { lines: seen[Math.floor(Math.random() * seen.length)].t, fresh: false };
}


// ---------- things to do ----------
const HS_NOTES = {
    n1: ['A BOOK: "A GUEST\'S MANUAL"', 'Rule one: the house is bigger at night. Rule two: do not count the windows. Rule three is a smudge.'],
    n2: ['A BOOK: "THE FIRST HAND"', 'He dealt one hand and called it the whole of his life. Later he learned that was true.'],
    n3: ['A BOOK: "SMALL MUSIC"', 'A lullaby: low, middle, high, middle. It is played for someone who has stopped listening.'],
    n4: ['A BOOK: "THE OTHER ROOM"', 'Sometimes the hall has a second door. It is not hidden. You only see it when you stop being afraid of what is behind it.', 'Or when the piano plays the wrong tune: the highest key, the lowest key, and again.'],
    n5: ['A BOOK: "ON SCRAPS"', 'What you cannot use, keep. Tooth, wire, candle. A workbench in the hall turns scraps into small kindnesses for the next run.'],
    n6: ['A LOOSE PAGE', 'In pencil: "If you can hear the radio and you did not turn it on, do not turn around. Count to ten. It will be gone. It always is."']
};
const HS_FORTUNES = [
    { id: 'LUCK', text: 'LUCK: your next run pays 20% more.', fx: { reward: 1.2 } },
    { id: 'WARD', text: 'WARD: your next run starts with +12 Sanity.', fx: { sanity: 12 } },
    { id: 'COIN', text: 'COIN: you will start your next run with $150 more.', fx: { cash: 150 } },
    { id: 'DREAD', text: 'DREAD: your next run starts with -10 Sanity, and pays 30% more.', fx: { sanity: -10, reward: 1.3 } }
];
const HS_RECIPES = [
    { id: 'lamp', name: 'SANITY LAMP', cost: { CANDLE: 2 }, text: 'Next run starts with +15 Sanity.', fx: { sanity: 15 } },
    { id: 'charm', name: 'COPPER CHARM', cost: { WIRE: 2, TOOTH: 1 }, text: 'Next run pays 15% more.', fx: { reward: 1.15 } },
    { id: 'kit', name: 'STARTER KIT', cost: { WIRE: 2 }, text: 'Next run starts with +$200.', fx: { cash: 200 } },
    { id: 'moon', name: 'MOON TONIC', night: 1, cost: { CANDLE: 2, TOOTH: 1 }, text: 'NIGHT ONLY. Next run starts with +20 Sanity.', fx: { sanity: 20 } },
    { id: 'mark', name: 'BLACK CANDLE', cost: { CANDLE: 3, WIRE: 1 }, text: 'Burn it: +1 Mark right now.', now: () => { addMarks(1); } }
];
const HS_SCRAP_NAME = { TOOTH: 'LOOSE TOOTH', WIRE: 'COPPER WIRE', CANDLE: 'CANDLE STUB' };
const HS_PIANO = [262, 294, 330, 349, 392, 440, 494];
