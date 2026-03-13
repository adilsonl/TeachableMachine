let model, webcam, labelContainer, maxPredictions;
let isRunning = false;
let animationId;

async function init() {
    // 1. Pega a URL do input
    const userURL = document.getElementById("model-url").value;

    if (!userURL.startsWith("https://")) {
        alert("Por favor, insira uma URL válida do Teachable Machine.");
        return;
    }

    if (isRunning) return;

    // Garante que a URL termine com barra
    const finalURL = userURL.endsWith("/") ? userURL : userURL + "/";

    const modelURL = finalURL + "model.json";
    const metadataURL = finalURL + "metadata.json";

    try {
        // Tenta carregar o modelo (exibe erro se a URL for inválida)
        model = await tmImage.load(modelURL, metadataURL);
    } catch (e) {
        alert("Erro ao carregar o modelo. Verifique se a URL está correta e se o modelo foi publicado.");
        return;
    }

    maxPredictions = model.getTotalClasses();

    const flip = true;
    webcam = new tmImage.Webcam(200, 200, flip);
    await webcam.setup();
    await webcam.play();
    
    isRunning = true;
    animationId = window.requestAnimationFrame(loop);

    document.getElementById("webcam-container").innerHTML = "";
    document.getElementById("webcam-container").appendChild(webcam.canvas);
    
    labelContainer = document.getElementById("label-container");
    labelContainer.innerHTML = "";
    for (let i = 0; i < maxPredictions; i++) {
        labelContainer.appendChild(document.createElement("div"));
    }

    document.getElementById("start-btn").disabled = true;
    document.getElementById("stop-btn").disabled = false;
    document.getElementById("model-url").disabled = true; // Trava o input enquanto roda
}

async function loop() {
    if (!isRunning) return;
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

function stop() {
    isRunning = false;
    if (webcam) {
        webcam.stop();
    }
    window.cancelAnimationFrame(animationId);

    document.getElementById("start-btn").disabled = false;
    document.getElementById("stop-btn").disabled = true;
    document.getElementById("model-url").disabled = false; // Libera o input de novo
}