# 🏃‍♂️ C25K Treadmill Trainer

Um assistente de treino baseado no programa **Couch to 5K** (do sofá aos 5km), desenvolvido especificamente para uso em esteira.

## 🎯 O Projeto
Este projeto surgiu da necessidade pessoal de ter um cronômetro prático e visual para acompanhar os intervalos de corrida e caminhada durante os treinos na esteira. A ideia foi criar uma ferramenta que eliminasse a distração e permitisse focar apenas na execução do exercício.

## 🛠️ Funcionalidades e Tecnologia
O app foi construído como um **PWA (Progressive Web App)**, o que traz várias vantagens:
* **Modo Offline:** Graças ao *Service Worker*, o app funciona sem internet após o primeiro acesso.
* **Instalável:** Pode ser adicionado à tela inicial do Android ou iOS como um aplicativo nativo, sem ocupar espaço de armazenamento.
* **Interface Simples:** Desenvolvido em HTML, CSS e JavaScript puro para garantir leveza e compatibilidade.

## 📁 Estrutura do Repositório
- `c25k.html`: Interface principal e estrutura do cronômetro.
- `script.js`: Lógica de temporização e sequenciamento dos treinos.
- `sw.js`: Configuração do Service Worker para suporte offline.
- `manifest.json`: Definições de ícone, cores e comportamento de instalação.
- `/favicon_io`: Ícones do aplicativo em diferentes resoluções.

## 🚀 Como usar
1. Acesse o projeto via [GitHub Pages](https://danielnsrj.github.io/c25ktrendmill/c25k.html).
2. Para instalar, abra o menu do seu navegador (Chrome ou Firefox) e selecione **"Instalar"** ou **"Adicionar à tela inicial"**.
3. O ícone aparecerá no seu celular, pronto para ser usado durante o treino.
