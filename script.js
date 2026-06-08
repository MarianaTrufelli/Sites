// script.js (parte atualizada)
function renderAcuityTest() {
    const currentLevel = testState.acuityResults.length;
    const ringSize = 100 - (currentLevel * 15); // Tamanho decrescente
    
    // Gerar abertura aleatória em uma das 8 direções
    const directions = ['top', 'top-right', 'right', 'bottom-right', 
                       'bottom', 'bottom-left', 'left', 'top-left'];
    const correctDirection = directions[Math.floor(Math.random() * directions.length)];
    
    const screen = document.createElement('div');
    screen.className = 'screen active';
    screen.innerHTML = `
        <h2>Teste de Acuidade Visual</h2>
        
        <div class="instructions">
            <p>1. Tape o olho <strong>esquerdo</strong></p>
            <p>2. Mantenha o dispositivo à <strong>distância de um braço</strong></p>
            <p>3. Selecione a direção da abertura no anel abaixo:</p>
        </div>
        
        <div class="landolt-ring" style="width: ${ringSize}px; height: ${ringSize}px">
            <div class="ring" data-direction="${correctDirection}"></div>
        </div>
        
        <div class="direction-selector">
            ${directions.map(dir => `
                <button class="dir-btn" data-dir="${dir}">
                    ${getDirectionIcon(dir)}
                </button>
            `).join('')}
        </div>
        
        <div class="controls">
            <button id="skip-btn">Não consigo ver</button>
        </div>
    `;
    app.appendChild(screen);
    
    // Adicionar eventos aos botões de direção
    document.querySelectorAll('.dir-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedDir = e.target.dataset.dir;
            const isCorrect = (selectedDir === correctDirection);
            
            testState.acuityResults.push({
                level: currentLevel,
                size: ringSize,
                correctDirection,
                selectedDirection: selectedDir,
                isCorrect
            });
            
            if(currentLevel < 6) {
                renderScreen('acuity');
            } else {
                renderScreen('color');
            }
        });
    });
    
    document.getElementById('skip-btn').addEventListener('click', () => {
        testState.acuityResults.push({
            level: currentLevel,
            size: ringSize,
            skipped: true
        });
        
        if(currentLevel < 6) {
            renderScreen('acuity');
        } else {
            renderScreen('color');
        }
    });
}

function getDirectionIcon(dir) {
    // Ícones Unicode para setas
    const icons = {
        'top': '↑',
        'top-right': '↗',
        'right': '→',
        'bottom-right': '↘',
        'bottom': '↓',
        'bottom-left': '↙',
        'left': '←',
        'top-left': '↖'
    };
    return icons[dir] || dir;
}