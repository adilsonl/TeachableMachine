// O link para o seu modelo fornecido pelo painel de exportação do Teachable Machine
const URL = "https://teachablemachine.withgoogle.com/models/ogoYhY2gn/";

let model, webcam, labelContainer, maxPredictions;

// Carrega o modelo de imagem e configura a webcam
async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    // Carrega o modelo e os metadados
    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    // Configuração da webcam
    const flip = true; // se deve espelhar a webcam
    webcam = new tmImage.Webcam(200, 200, flip); // largura, altura, flip
    await webcam.setup(); // solicita acesso à webcam
    await webcam.play();
    window.requestAnimationFrame(loop);

    // Adiciona elementos ao DOM
    document.getElementById("webcam-container").appendChild(webcam.canvas);
    labelContainer = document.getElementById("label-container");
    
    // Limpa o container antes de adicionar novos labels (evita duplicação se clicar Start de novo)
    labelContainer.innerHTML = "";
    for (let i = 0; i < maxPredictions; i++) {
        labelContainer.appendChild(document.createElement("div"));
    }
}

async function loop() {
    webcam.update(); // atualiza o frame da webcam
    await predict();
    window.requestAnimationFrame(loop);
}

// Passa a imagem da webcam pelo modelo para prever
async function predict() {
    // predict pode receber um elemento html de imagem, vídeo ou canvas
    const prediction = await model.predict(webcam.canvas);
    for (let i = 0; i < maxPredictions; i++) {
        const classPrediction =
            prediction[i].className + ": " + (prediction[i].probability * 100).toFixed(0) + "%";
        labelContainer.childNodes[i].innerHTML = classPrediction;
    }
}