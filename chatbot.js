const chatbotDatabase = [
    {
        intent: 'jam_operasional',
        questions: ['buka jam berapa', 'jam berapa buka', 'buka kapan', 'jam operasional', 'jam buka'],
        answer: 'Kami buka setiap hari pukul 10.00 – 22.00 WIB 😊'
    },
    {
        intent: 'jam_operasional',
        questions: ['tutup jam berapa', 'jam berapa tutup', 'tutup kapan'],
        answer: 'Ayam Geprek buka sampai jam 22.00 WIB'
    },
    {
        intent: 'lokasi',
        questions: ['lokasinya di mana', 'dimana lokasinya', 'alamat', 'dimana alamat', 'lokasi', 'dimana'],
        answer: 'Kami berlokasi di Jl. ___, Makassar. Bisa cek Google Maps ya 📍'
    },
    {
        intent: 'menu',
        questions: ['ada menu apa saja', 'menu apa saja', 'menu', 'ada apa saja', 'list menu', 'daftar menu'],
        answer: 'Kami punya Ayam Geprek Original, Keju, Sambal Matah, dan Mozzarella'
    },
    {
        intent: 'harga',
        questions: ['harga ayam geprek berapa', 'berapa harga', 'harga', 'harga berapa', 'berapa', 'price'],
        answer: 'Harga mulai dari Rp15.000 saja'
    },
    {
        intent: 'pedas',
        questions: ['bisa pilih level pedas', 'level pedas', 'pedas', 'ada level pedas', 'pilih pedas'],
        answer: 'Bisa! Level pedas tersedia dari 1–10 🔥'
    },
    {
        intent: 'delivery',
        questions: ['bisa pesan online', 'pesan online', 'delivery', 'gojek', 'grab', 'gofood', 'grabfood', 'pesan'],
        answer: 'Bisa melalui GoFood & GrabFood'
    },
    {
        intent: 'pembayaran',
        questions: ['bisa bayar apa saja', 'metode pembayaran', 'pembayaran', 'bayar', 'cara bayar', 'payment'],
        answer: 'Kami menerima cash, QRIS, dan transfer'
    },
    {
        intent: 'halal',
        questions: ['halal tidak', 'halal', 'halal kah', 'apakah halal', 'halal atau tidak'],
        answer: 'InsyaAllah halal, bahan dan proses kami terjamin'
    }
];

// Fungsi untuk mencari jawaban berdasarkan pertanyaan user
function findAnswer(userQuestion) {
    const question = userQuestion.toLowerCase().trim();
    
    // Cari di database
    for (const item of chatbotDatabase) {
        for (const keyword of item.questions) {
            if (question.includes(keyword)) {
                return item.answer;
            }
        }
    }
    
    // Jika tidak ditemukan, kembalikan jawaban default
    return null;
}

// Fungsi untuk menambahkan pesan ke chat
function addMessage(text, isUser = false) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const p = document.createElement('p');
    p.textContent = text;
    messageDiv.appendChild(p);
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Fungsi untuk memproses pesan user
function processMessage() {
    const input = document.getElementById('chatbot-input');
    const userMessage = input.value.trim();
    
    if (!userMessage) return;
    
    // Tampilkan pesan user
    addMessage(userMessage, true);
    input.value = '';
    
    // Simulasi delay typing
    setTimeout(() => {
        const answer = findAnswer(userMessage);
        
        if (answer) {
            // Jawaban ditemukan di database
            addMessage(answer, false);
        } else {
            // Jawaban tidak ditemukan - hanya bisa menjawab sesuai database
            addMessage('tanya ma na ku geleng geleng! 😊', false);
        }
    }, 500);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotInput = document.getElementById('chatbot-input');
    
    // Toggle chatbot window
    chatbotToggle.addEventListener('click', function() {
        chatbotWindow.classList.toggle('active');
    });
    
    // Close chatbot
    chatbotClose.addEventListener('click', function() {
        chatbotWindow.classList.remove('active');
    });
    
    // Send message on button click
    chatbotSend.addEventListener('click', processMessage);
    
    // Send message on Enter key
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            processMessage();
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
