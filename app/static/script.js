const send = document.getElementById("send");
const input = document.getElementById("message");
const chatBox = document.getElementById("chat-box");


function addMessage(message, type){

    const div = document.createElement("div");

    div.className = type;

    div.innerText = message;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}


async function sendMessage(){

    const msg = input.value.trim();

    if(msg === "") return;


    // User message
    addMessage(
        "You: " + msg,
        "user-message"
    );


    input.value = "";


    // Loading
    const loading = document.createElement("div");
    loading.className = "ai-message";
    loading.innerText = "🤖 Mr.AI is thinking...";
    chatBox.appendChild(loading);


    try{

        const response = await fetch("/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                message:msg
            })

        });


        const data = await response.json();


        loading.remove();


        addMessage(
            "🤖 Mr.AI: " + data.ai,
            "ai-message"
        );


    }

    catch(error){

        loading.remove();

        addMessage(
            "Error connecting AI",
            "ai-message"
        );

    }

}


send.onclick = sendMessage;


// Enter key support
input.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        sendMessage();
    }

});