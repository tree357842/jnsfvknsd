const chatText = document.getElementById("chatText");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendChat);

async function sendChat() {
  const apiKey = document.getElementById("apiKey").value.trim();
  const baseUrl = document.getElementById("baseUrl").value.trim();
  const model = document.getElementById("model").value.trim();
  const prompt = document.getElementById("prompt").value.trim();

  if (!apiKey || !baseUrl || !model || !prompt) {
    chatText.setAttribute("value", "⚠️ Please fill in all fields.");
    return;
  }

  chatText.setAttribute("value", "Thinking...");

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content ||
      "No response received.";

    chatText.setAttribute(
      "value",
      `You:\n${prompt}\n\nAI:\n${reply}`
    );

  } catch (err) {
    chatText.setAttribute(
      "value",
      `Error:\n${err.message}`
    );
  }
}
