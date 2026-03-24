# 🧠 Dynamic Teachable Machine AI Monitor

Uma aplicação web responsiva projetada para rodar modelos de Visão Computacional (Image Classification) treinados no **Google Teachable Machine** diretamente no navegador, em tempo real.

🎯 **Teste agora mesmo:** [Acesse a demonstração ao vivo aqui!](https://adilsonl.github.io/TeachableMachine/)

## ✨ Funcionalidades

- **🔄 Carregamento Dinâmico de Modelos:** Diferente de aplicações estáticas, você pode colar a URL de qualquer modelo do Teachable Machine para testá-lo imediatamente, sem alterar o código.
- **📱 Suporte Mobile Avançado:** O sistema detecta automaticamente se você está usando um celular e prioriza a câmera traseira (`environment`), além de adaptar a interface para telas menores.
- **📊 Monitoramento Visual:** Barras de progresso dinâmicas em estilo neon mostram a probabilidade (certeza) de cada classe detectada em tempo real.
- **📝 Histórico de Eventos:** O painel inferior registra automaticamente detecções com alta confiança (mais de 95%), funcionando como um log de monitoramento.
- **💾 Exportação de Logs:** Baixe os registros das detecções em um arquivo `.txt` para análises posteriores, ou limpe o histórico com um clique.

## 🚀 Como Usar

1. Acesse o [Google Teachable Machine](https://teachablemachine.withgoogle.com/).
2. Crie e treine um **Projeto de Imagem** com as suas classes.
3. Clique em **Exportar Modelo**, selecione **Tensorflow.js** e faça o upload (nuvem). Copie o link gerado (ex: `https://teachablemachine.withgoogle.com/models/SUA-CHAVE-AQUI/`).
4. Abra esta aplicação, cole a URL no campo de texto e clique em **Iniciar**.
5. Conceda a permissão da câmera no navegador e veja a mágica acontecer!

## 🛠️ Tecnologias Utilizadas

- **HTML5 & CSS3:** Semântica moderna e layouts responsivos com CSS Grid/Flexbox (Tema Neon/Dark).
- **JavaScript (Vanilla):** Lógica da aplicação, manipulação do DOM e detecção de dispositivos móveis.
- **[TensorFlow.js](https://www.tensorflow.org/js):** Motor principal por trás da execução do Machine Learning no navegador.
- **[Teachable Machine Image Library](https://github.com/googlecreativelab/teachablemachine-community/tree/master/libraries/image):** Biblioteca do Google para carregar e realizar predições com os modelos de imagem de forma simplificada.

## 📱 Responsividade

O design é otimizado para celulares. Ao abrir no celular:
- A câmera traseira é ativada por padrão para facilitar o escaneamento de ambientes.
- Os botões se expandem para ocupar 100% da tela.
- O layout se reorganiza em colunas em vez de exibir a câmera lado a lado com os gráficos.
