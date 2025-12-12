const msgInput = document.getElementById("msgInput");
const msgBox = document.getElementById("messages");

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text) return;

  db.ref("chat").push({
    text: text,
    time: Date.now()
  });

  msgInput.value = "";
}

db.ref("chat").on("child_added", (snapshot) => {
  const msgData = snapshot.val();
  const div = document.createElement("div");
  div.className = "message";
  div.innerText = msgData.text;
  msgBox.appendChild(div);
  msgBox.scrollTop = msgBox.scrollHeight;
});