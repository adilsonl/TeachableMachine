const URL = "https://teachablemachine.withgoogle.com/models/ogoYhY2gn/";

let model, webcam, labelContainer, maxPredictions;
let isRunning = false; // Variável de controle do loop
let animationId; // Para cancelar o frame de animação

async function init() {
    if (isRunning) return; // Evita iniciar múltiplos processos

    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    const flip = true;
    webcam = new tmImage.Webcam(200, 200, flip);
    await webcam.setup();
    await webcam.play();
    
    isRunning = true;
    animationId = window.requestAnimationFrame(loop);

    // Gerenciamento de interface
    document.getElementById("webcam-container").innerHTML = ""; // Limpa antes de adicionar
    document.getElementById("webcam-container").appendChild(webcam.canvas);
    
    labelContainer = document.getElementById("label-container");
    labelContainer.innerHTML = "";
    for (let i = 0; i < maxPredictions; i++) {
        labelContainer.appendChild(document.createElement("div"));
    }

    // Alterna os botões
    document.getElementById("start-btn").disabled = true;
    document.getElementById("stop-btn").disabled = false;
}

async function loop() {
    if (!isRunning) return; // Se for falso, para o loop aqui

    webcam.update();
    await predict();
    animationId = window.requestAnimationFrame(loop);
}

async function predict() {
    const prediction = await model.predict(webcam.canvas);
    for (let i = 0; i < maxPredictions; i++) {
        const classPrediction =
            prediction[i].className + ": " + (prediction[i].probability * 100).toFixed(0) + "%";
        labelContainer.childNodes[i].innerHTML = classPrediction;
    }
}

// Função para parar tudo
function stop() {
    isRunning = false; // Para o loop
    if (webcam) {
        webcam.stop(); // Desliga a câmera (luzinha do PC apaga)
    }
    window.cancelAnimationFrame(animationId); // Interrompe a renderização

    // Reseta a interface
    document.getElementById("start-btn").disabled = false;
    document.getElementById("stop-btn").disabled = true;
    console.log("Modelo parado.");
}