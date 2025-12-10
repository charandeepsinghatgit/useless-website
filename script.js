// Completely useless functions for a completely useless website

let count = 0;

function randomButtonClick() {
    const responses = [
        "Nothing happened 🎭",
        "You clicked it. Good job. 👏",
        "Why are you clicking me? 😭",
        "Achievement Unlocked: Clicking 🏆",
        "The void clicks back 👁️",
        "That was pointless 🎲",
        "Did you expect something? 🤔",
        "BEEP BOOP 🤖",
        "You wasted 1 millisecond 😂"
    ];
    
    const randomIndex = Math.floor(Math.random() * responses.length);
    document.getElementById('randomText').textContent = responses[randomIndex];
}

function incrementCounter() {
    count++;
    document.getElementById('counter').textContent = count;
    
    if (count === 42) {
        document.getElementById('randomText').textContent = "The meaning of... absolutely nothing!";
    }
    if (count === 100) {
        document.getElementById('randomText').textContent = "You have too much free time 😂";
    }
}

function changeColor() {
    const colors = [
        '#ff6b6b', '#4ecdc4', '#45b7d1', '#f7b731',
        '#5f27cd', '#00d2d3', '#ff9ff3', '#54a0ff',
        '#48dbfb', '#ff6348', '#1dd1a1'
    ];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const ball = document.getElementById('colorBall');
    ball.style.background = randomColor;
    ball.style.boxShadow = `0 0 30px ${randomColor}`;
}

function showUselessFact() {
    const facts = [
        "Bananas are berries, but strawberries aren't. Useless fact #1 ✅",
        "A group of flamingos is called a 'flamboyance'. Remember this never. 💫",
        "Octopuses have three hearts. They still don't love you. 💔",
        "Honey never goes bad. Unlike your motivation. 🍯",
        "Penguins have knees. You didn't need to know this. 🐧",
        "Sloths only defecate once a week. Have you checked your schedule? 💩",
        "A shrimp's heart is in its head. How relatable. ❤️",
        "Wombats poop cubes. Nature is weird. 📦",
        "Cats have a third eyelid. You don't. Sad. 😸",
        "The shortest war lasted 38 minutes. This conversation probably took longer. ⚔️"
    ];
    
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    document.getElementById('factText').textContent = randomFact;
}

// Easter egg: Konami code detection (for fun)
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            document.body.style.animation = 'spin 2s infinite';
            alert('🎉 You found the secret! The website is now spinning. You\'re welcome. 🎉');
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});
