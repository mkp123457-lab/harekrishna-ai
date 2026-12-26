async function getAIResponse() {
  const input = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');
  const message = input.value;



  if (message.trim() === '') return;

  chatBox.innerHTML += `<p><b>ଆପଣ:</b> ${message}</p>`;
  input.value = '';

  try {
    const response = await fetch('https://api.example.com/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await response.json();
    chatBox.innerHTML += `<p><b>ବୋଟ୍:</b> ${data.reply}</p>`;
  } catch (error) {
    chatBox.innerHTML += `<p><b>ବୋଟ୍:</b> କିଛି ଅସୁବିଧା ହେଲା, ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ। </p>`;
  }
}
