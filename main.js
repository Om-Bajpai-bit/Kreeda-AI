// main.js
// Kreeda AI – Sports Chatbot Assistant
// Placeholder for AI integration

const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

function appendMessage(sender, message) {
  const msgDiv = document.createElement('div');
  msgDiv.className = sender === 'user' ? 'text-right mb-2' : 'text-left mb-2';
  msgDiv.innerHTML = `<span class="font-semibold">${sender === 'user' ? 'You' : 'Kreeda AI'}:</span> ${message}`;
  chatWindow.appendChild(msgDiv);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const message = userInput.value.trim();
  if (!message) return;
  appendMessage('user', message);
  userInput.value = '';
  // Placeholder AI response
  setTimeout(() => {
    appendMessage('ai', "I'm an AI sports assistant. (AI integration coming soon!)");
  }, 600);
});
