let model, webcam, labelContainer, maxPredictions;
let isRunning = false;
let animationId;
let lastDetectedClass = "";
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

    // Detecta se é dispositivo móvel para ajustar a câmera
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const flip = !isMobile; // Espelha no desktop, mas geralmente não espelhamos a câmera traseira do mobile

    webcam = new tmImage.Webcam(200, 200, flip);
    
    // Tenta usar a câmera traseira ('environment') no mobile e a frontal ('user') no desktop
    await webcam.setup({ facingMode: isMobile ? "environment" : "user" }); 
    
    // Necessário para funcionar no iOS (Safari) sem abrir o player em tela cheia
    if (webcam.webcam) {
        webcam.webcam.setAttribute("playsinline", true);
    }
    
    await webcam.play();
    
    isRunning = true;
    animationId = window.requestAnimationFrame(loop);

    document.getElementById("webcam-container").innerHTML = "";
    document.getElementById("webcam-container").appendChild(webcam.canvas);
    
    labelContainer = document.getElementById("label-container");
    labelContainer.innerHTML = "";
    for (let i = 0; i < maxPredictions; i++) {
        const row = document.createElement("div");
        row.className = "prediction-row";

        row.innerHTML = `
            <span class="label-text" id="text-${i}"></span>
            <div class="bar-container">
                <div class="bar-fill" id="bar-${i}"></div>
            </div>
        `;
        labelContainer.appendChild(row);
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
        const percentage = (prediction[i].probability * 100).toFixed(0);
        const barFill = document.getElementById(`bar-${i}`);
        const labelText = document.getElementById(`text-${i}`);
        
        // Atualiza o texto
        labelText.innerHTML = `${prediction[i].className}: ${percentage}%`;

        // Atualiza a largura da barra
        barFill.style.width = percentage + "%";

        // Bônus: muda a cor se a confiança for muito alta
        if (percentage > 80) {
            barFill.style.backgroundColor = "#2196F3"; // Azul para alta confiança
        } else {
            barFill.style.backgroundColor = "#4CAF50"; // Verde padrão
        }

        if (percentage > 95 && prediction[i].className !== lastDetectedClass) {
            addEventToLog(prediction[i].className, percentage);
            lastDetectedClass = prediction[i].className;
        }
    }
}

function addEventToLog(className, probability) {
    const log = document.getElementById("event-log");
    const now = new Date();
    const timeString = now.getHours() + ":" + now.getMinutes().toString().padStart(2, '0') + ":" + now.getSeconds().toString().padStart(2, '0');

    const eventCard = document.createElement("div");
    eventCard.className = "event-card";
    eventCard.innerHTML = `
        <div class="event-time">${timeString}</div>
        <div><strong>Detectado:</strong> ${className}</div>
        <div style="color: #00e676">${probability}% de certeza</div>
    `;

    log.appendChild(eventCard);
}

// Lembre-se de resetar o lastDetectedClass no stop()
function stop() {
    isRunning = false;
    lastDetectedClass = ""; // Reseta para a próxima vez
    if (webcam) webcam.stop();
    window.cancelAnimationFrame(animationId);
    document.getElementById("start-btn").disabled = false;
    document.getElementById("stop-btn").disabled = true;
    document.getElementById("model-url").disabled = false;
}


function clearLog() {
    if (confirm("Deseja limpar todo o histórico?")) {
        document.getElementById("event-log").innerHTML = "";
        lastDetectedClass = "";
    }
}

// 2. Função para Exportar o Log para um arquivo TXT
function downloadLog() {
    const events = document.querySelectorAll(".event-card");
    if (events.length === 0) {
        alert("Não há eventos para exportar.");
        return;
    }

    let logContent = "RELATÓRIO DE DETECÇÃO - AI MONITOR\n";
    logContent += "Data: " + new Date().toLocaleDateString() + "\n";
    logContent += "--------------------------------------\n\n";

    events.forEach(event => {
        // Extrai o texto de cada card de evento
        const time = event.querySelector(".event-time").innerText;
        const text = event.innerText.replace(time, "").trim();
        logContent += `[${time}] ${text}\n`;
    });

    // Cria o arquivo para download
    const blob = new Blob([logContent], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    
    a.href = url;
    a.download = `log_deteccao_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}