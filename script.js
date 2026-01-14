const chatBox = document.getElementById("chatBox");
    const userInput = document.getElementById("userInput");

    const botReplies = [
      { keywords: ["hi", "hello"], reply: "Hello! 🎥 How can I help you with movies today?" },
      { keywords: ["recommend"], reply: "Sure! What genre do you like? Action, Comedy, Horror, or Romance?" },
      { keywords: ["action"], reply: "You should watch *John Wick*, *Avengers*, or *Mad Max: Fury Road*!" },
      { keywords: ["comedy"], reply: "Try *3 Idiots*, *The Hangover*, or *Home Alone*!" },
      { keywords: ["horror"], reply: "You might enjoy *The Conjuring*, *IT*, or *Insidious*!" },
      { keywords: ["romance"], reply: "You can watch *Titanic*, *The Notebook*, or *La La Land*." },
      { keywords: ["actor"], reply: "Tell me the actor's name, and I will suggest movies!" },
      { keywords: ["srk", "shah rukh khan"], reply: "Some popular SRK movies are *DDLJ*, *Chennai Express*, and *Pathaan*." },
      { keywords: ["latest"], reply: "I recommend checking current theater releases online for the latest movies." },
      { keywords: ["bye"], reply: "Goodbye! 🍿 Enjoy your movie time!" }
    ];

    function addMessage(text, sender) {
      const msg = document.createElement("div");
      msg.classList.add("message", sender);
      msg.innerText = text;
      chatBox.appendChild(msg);
      chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getBotReply(userText) {
      userText = userText.toLowerCase();

      for (let item of botReplies) {
        for (let key of item.keywords) {
          if (userText.includes(key)) return item.reply;
        }
      }

      return "Sorry, I didn't understand that. You can ask for movie recommendations or genres.";
    }

    function sendMessage() {
      const text = userInput.value.trim();
      if (text === "") return;

      addMessage(text, "user");

      setTimeout(() => {
        const reply = getBotReply(text);
        addMessage(reply, "bot");
      }, 500);

      userInput.value = "";
    }

    // Enter key support
    userInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") sendMessage();
    });

    // Initial bot message
    addMessage("Hi! I'm your movie assistant. Ask me for recommendations! 🎬", "bot");