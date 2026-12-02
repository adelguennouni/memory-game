const FIXED_COLS = 6;

const themeEmojis = {
    fruits: ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🍍', '🥝', '🍑', '🍋', '🥥', '🥑', '🍈', '🍐', '🍊', '🍅', '🥕', '🌽', '🌶️', '🥒', '🍄', '🥜', '🌰', '🍞', '🧀', '🍖', '🍗', '🍔', '🍟', '🍕', '🌭', '🥪', '🌮', '🌯', '🥙', '🍳', '🥚', '🥞', '🥓', '🍿', '🥗', '🍲', '🍛', '🍜', '🍝', '🍠', '🍢', '🍣', '🍤', '🍥'],
    animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🦗', '🕷️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟'],
    vehicles: ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🚚', '🚛', '🚜', '🛵', '🏍️', '🚲', '🛴', '🛹', '🛺', '🚂', '🚆', '🚄', '🚅', '🚈', '🚇', '🚊', '🚝', '✈️', '🛫', '🛬', '🛩️', '🛰️', '🚀', '🛸', '🚁', '🛶', '⛵', '🚤', '🛥️', '🛳️', '🚢', '⚓', '⛽', '🚧', '🚦', '🚥', '🚏', '🗺️', '🧭'],
    tools: ['⌚', '📱', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🖲️', '🕹️', '🗜️', '💽', '💾', '💿', '📀', '📼', '📷', '📸', '📹', '🎥', '📽️', '🎞️', '📞', '☎️', '📟', '📠', '📺', '📻', '🎙️', '🎚️', '🎛️', '⏱️', '⏲️', '⏰', '🕰️', '⌛', '⏳', '📡', '🔋', '🔌', '💡', '🔦', '🕯️', '🧯', '🛢️', '💸', '💵', '💴', '💶', '💷', '🪙'],
    nature: ['🌲', '🌳', '🌴', '🌵', '🌷', '🌸', '🌹', '🌻', '🌼', '⭐', '🌟', '🌙', '☀️', '🌤️', '⛅', '🌧️', '⛈️', '🌩️', '❄️', '⛄', '🔥', '💧', '🌊', '🌈', '⚡', '🌀', '🌍', '🌋', '🍁', '🍀', '🌿', '🌱', '🌾', '🍃', '🐚', '🪨', '🪵', '➿', '☄️', '🪐', '🌌', '🌠', '🎇', '🎆', '🏙️', '🌄', '🌅', '🌆', '🌇', '🏔️'],
    sports: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🥅', '⛳', '🏹', '🎣', '🤿', '🥊', '🥋', '🛹', '🛼', '🛷', '⛸️', '🥌', '🏆', '🥇', '🥈', '🥉', '🏅', '🎖️', '🏵️', '🎗️', '🎫', '🎟️', '🎪', '🤹', '🤹‍♂️', '🤹‍♀️', '🎭', '🎨', '🎬', '🎤', '🎧', '🎼', '🎹', '🥁'],
    fashion: [
    '👓', '🕶️', '🥽', '👔', '👕', '👖', '🧣', '🧤', '🧥', '🧦','👗', '👘', '🥻', '🩱', '🩲', '🩳', '👙', '👚', '👛', '👜', '👝', '🛍️', '🎒', '👞', '👟', '🥾', '🥿', '👠', '👡', '👢', '👑', '👒', '🎩', '🎓', '🧢', '⛑️', '💄', '💍', '💎', '🧳', '🌂', '☂️', '🪖', '📿', '🎀', '🪭', '⌚', '👜'
]
};

let timerInterval = null;
let seconds = 0;
let moves = 0;

function playSuccessSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15);

        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function getGridConfig(selection) {
    const map = {
        '6x3':  { rows: 3,  cols: FIXED_COLS },
        '6x5':  { rows: 5,  cols: FIXED_COLS },
        '6x8':  { rows: 8,  cols: FIXED_COLS },
        '6x10': { rows: 10, cols: FIXED_COLS },
        '6x16': { rows: 16, cols: FIXED_COLS }
    };
    return map[selection] || { rows: 8, cols: FIXED_COLS };
}

function startGame() {
    clearInterval(timerInterval);
    seconds = 0;
    moves = 0;
    document.getElementById('timer').textContent = seconds;
    document.getElementById('movesCount').textContent = moves;

    const grid = document.getElementById('gameGrid');
    grid.innerHTML = '';

    const categoryKey = document.getElementById('category').value;
    const selection = document.getElementById('difficulty').value;
    const { rows, cols } = getGridConfig(selection);

    const gap = rows >= 10 ? 4 : 6;
    const horizontalPadding = 16;
    const availableWidth = Math.min(window.innerWidth - horizontalPadding, 540);
    const cardSize = Math.floor((availableWidth - gap * (cols - 1)) / cols);
    const fontSize = Math.max(16, Math.floor(cardSize * 0.56));

    grid.style.gap = `${gap}px`;
    grid.style.gridTemplateColumns = `repeat(${cols}, ${cardSize}px)`;

    const totalCards = rows * cols;
    const pairsNeeded = totalCards / 2;

    const uniqueItems = Array.from(new Set(themeEmojis[categoryKey] || []));
    const pairsNeeded = Math.min(Math.floor(totalCards / 2), uniqueItems.length);
    const selectedItems = shuffleArray(uniqueItems).slice(0, pairsNeeded);
    const shuffledItems = shuffleArray([...selectedItems, ...selectedItems]);

    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let matches = 0;
    let timerStarted = false;

    shuffledItems.forEach((item) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.style.fontSize = `${fontSize}px`;
        card.dataset.emoji = item;

        card.addEventListener('click', () => {
            if (lockBoard || card === firstCard || card.classList.contains('active') || card.classList.contains('matched')) return;

            if (!timerStarted) {
                timerStarted = true;
                timerInterval = setInterval(() => {
                    seconds++;
                    document.getElementById('timer').textContent = seconds;
                }, 1000);
            }

            card.textContent = item;
            card.classList.add('active');

            if (!firstCard) {
                firstCard = card;
                return;
            }

            secondCard = card;
            moves++;
            document.getElementById('movesCount').textContent = moves;
            checkForMatch();
        });

        grid.appendChild(card);
    });

    function checkForMatch() {
        const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

        if (isMatch) {
            matches++;
            playSuccessSound();

            firstCard.classList.add('matched');
            secondCard.classList.add('matched');

            resetBoard();
            if (matches === pairsNeeded) {
                clearInterval(timerInterval);
                setTimeout(() => {
                    alert(`🎉 مبروك! أتممت التحدي في ${seconds} ثانية و ${moves} محاولة.`);
                }, 300);
            }
        } else {
            lockBoard = true;
            setTimeout(() => {
                firstCard.textContent = '';
                firstCard.classList.remove('active');
                secondCard.textContent = '';
                secondCard.classList.remove('active');
                resetBoard();
            }, 800);
        }
    }

    function resetBoard() {
        [firstCard, secondCard, lockBoard] = [null, null, false];
    }
}

window.onload = startGame;
