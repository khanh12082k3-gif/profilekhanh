const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

class Firework {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.particles = [];
        this.createParticles();
    }

    createParticles() {
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: this.x,
                y: this.y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 100,
                color: `hsl(${Math.random() * 360}, 100%, 50%)`
            });
        }
    }

    update() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.1; // gravity
            particle.life--;
        });
        this.particles = this.particles.filter(particle => particle.life > 0);
    }

    draw() {
        this.particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    fireworks.forEach(firework => {
        firework.update();
        firework.draw();
    });
    fireworks = fireworks.filter(firework => firework.particles.length > 0);
    requestAnimationFrame(animate);
}

animate();

document.getElementById('giftBtn').addEventListener('click', () => {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.5;
            fireworks.push(new Firework(x, y));
        }, i * 200);
    }
});

// Placeholder for profile data - you can edit these
document.getElementById('name').textContent = 'Lê Quốc Khánh';
document.getElementById('position').textContent = 'Nhân viên tại JOYWORK';
document.getElementById('profileImg').src = 'https://scontent.fhan5-10.fna.fbcdn.net/v/t39.30808-6/462798605_1272707567246924_265647985757543268_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeFNmo4pX9AGQ3XiDvPP4aIxkFhVYwYm-umQWFVjBib66Tgq9mdXqFBRNE8cLpzz5yTl61U2vrgqYXdBKKKyAU-c&_nc_ohc=OD0cHM3nJAAQ7kNvwFeb90m&_nc_oc=Ado5S8Sn1uIF6D2TSSxKXsECbSL5J-x3uGZruyhjm_ZJGAGTt1l-VY0omHG5ZWo2lOs&_nc_zt=23&_nc_ht=scontent.fhan5-10.fna&_nc_gid=dk8-Foydss-yfoj8TQpVLA&_nc_ss=7a3a8&oh=00_Af3_lAZQWoS0LR0g8BPbBP5i9DL1ACOhEdGL61KhVctfIw&oe=69E4CC25'; // Replace with actual image link

// Placeholder for social links - replace with actual URLs
document.getElementById('facebookBtn').href = 'https://www.facebook.com/yourprofile';
document.getElementById('zaloBtn').href = 'https://zalo.me/yourphone';
document.getElementById('linkedinBtn').href = 'https://www.linkedin.com/in/yourprofile';

// Telegram configuration: fill these with your bot token and chat id
const telegramBotToken = '8656462923:AAHYsO-8s_JhC2pb479bfa9K3pV-bBcdfWI';
const telegramChatId = '1296082500';

async function sendTelegramMessage(text) {
    if (!telegramBotToken || !telegramChatId || telegramBotToken.includes('YOUR_TELEGRAM') || telegramChatId.includes('YOUR_TELEGRAM')) {
        return;
    }

    const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`;
    const payload = {
        chat_id: telegramChatId,
        text,
        parse_mode: 'HTML'
    };

    try {
        await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
    } catch (error) {
        console.error('Telegram send error:', error);
    }
}

// Message functionality
const messageForm = document.getElementById('messageForm');
const messagesList = document.getElementById('messagesList');

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('messages')) || [];
    messagesList.innerHTML = '';
    messages.forEach(msg => {
        const messageItem = document.createElement('div');
        messageItem.className = 'message-item';
        messageItem.innerHTML = `<strong>${msg.name}:</strong> ${msg.message}`;
        messagesList.appendChild(messageItem);
    });
}

messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const message = document.getElementById('messageText').value.trim();
    if (name && message) {
        const messages = JSON.parse(localStorage.getItem('messages')) || [];
        const newMessage = { name, message };
        messages.push(newMessage);
        localStorage.setItem('messages', JSON.stringify(messages));
        loadMessages();

        const telegramText = `<b>Lời nhắn mới</b>\nTên: ${name}\nNội dung: ${message}`;
        sendTelegramMessage(telegramText);

        messageForm.reset();
    }
});

loadMessages();