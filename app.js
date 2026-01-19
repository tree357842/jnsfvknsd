const chatText = document.getElementById("chatText");

const apiKeyInput = document.getElementById("apiKey");
const baseUrlInput = document.getElementById("baseUrl");
const modelInput = document.getElementById("model");
const promptInput = document.getElementById("prompt");

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    handleAction(action);
  });
});

function handleAction(action) {
  if (action === "apikey") focusInput(apiKeyInput, "Enter API Key");
  if (action === "baseurl") focusInput(baseUrlInput, "Enter Base URL");
  if (action === "model") focusInput(modelInput, "Enter Model Name");
  if (action === "prompt") focusInput(promptInput, "Enter Message");
  if (action === "send") sendChat();
}

function focusInput(input, label) {
  chatText.setAttribute("value", label);
  input.focus();
}

async function sendChat() {
  const apiKey = apiKeyInput.value.trim();
  const baseUrl = baseUrlInput.value.trim();
  const model = modelInput.value.trim();
  const prompt = promptInput.value.trim();

  if (!apiKey || !baseUrl || !model || !prompt) {
    chatText.setAttribute("value", "⚠️ Missing required fields.");
    return;
  }

  chatText.setAttribute("value", "Thinking...");

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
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

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content || "No response.";

    chatText.setAttribute(
      "value",
      `You:\n${prompt}\n\nAI:\n${reply}`
    );

  } catch (e) {
    chatText.setAttribute("value", `Error:\n${e.message}`);
  }
}

