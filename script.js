function getAIResponse() {
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const message = input.value;
if (message.trim() === '') return;
chatBox.innerHTML += <p>ତումେ: ${message}</p>;
chatBox.innerHTML += <p>AI: ପ୍ରଣାମ! ମୁଁ ତୁମକୁ କିଭଳି ସାହାଯ୍ୟ କରିପାରିବି?</p>;
input.value = '';
}
