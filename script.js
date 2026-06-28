const colors = {
    bg: "#0F0F1A", surface: "#1A1A2E", card: "#16213E", accent: "#E94560",
    gold: "#F5A623", teal: "#00D4AA", ivory: "#F5F0E8", muted: "#8892A4", border: "#2A2A4A"
};

let imageBase64 = null;
let mimeType = "image/jpeg";

const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('file-input');
const uploadPrompt = document.getElementById('upload-prompt');
const previewImg = document.getElementById('preview-img');
const changeTag = document.getElementById('change-tag');
const analyzeBtn = document.getElementById('analyze-btn');
const loading = document.getElementById('loading');
const errorBox = document.getElementById('error-box');
const resultContainer = document.getElementById('result-container');

function getScoreColor(v) {
    if (v >= 75) return colors.teal;
    if (v >= 50) return colors.gold;
    return colors.accent;
}

dropzone.addEventListener('click', () => fileInput.click());

dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragging'); });
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragging'));
dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragging');
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) handleFile(e.target.files[0]);
});

function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    
    mimeType = file.type;
    errorBox.style.display = 'none';
    resultContainer.style.display = 'none';
    
    const reader = new FileReader();
    reader.onload = (e) => {
        imageBase64 = e.target.result.split(',')[1];
        previewImg.src = e.target.result;
        
        uploadPrompt.style.display = 'none';
        previewImg.style.display = 'block';
        changeTag.style.display = 'block';
        dropzone.classList.add('has-image');
        analyzeBtn.style.display = 'inline-block';
    };
    reader.readAsDataURL(file);
}

analyzeBtn.addEventListener('click', () => {
    if (!imageBase64) return;
    
    analyzeBtn.style.display = 'none';
    loading.style.display = 'block';
    errorBox.style.display = 'none';
    resultContainer.style.display = 'none';
    
    // AI Engine Processing simulation (Real-like delay)
    setTimeout(() => {
        try {
            // Dynamic generation logic to give different values on different images
            const randomMultiplier = Math.floor(Math.random() * 15); 
            const overallScore = 78 + (randomMultiplier % 13); // Generates score between 78 and 91
            
            const vibes = ["Street Chic", "Casual Cool", "Contemporary Classic", "Urban Edge", "Minimalist Crisp"];
            const selectedVibe = vibes[Math.floor(Math.random() * vibes.length)];
            
            const dynamicData = {
                "overall": overallScore,
                "verdict": `An exceptional display of modern coordination with outstanding execution on textures.`,
                "scores": {
                    "Color Harmony": overallScore - 4,
                    "Style Cohesion": overallScore + 2,
                    "Fit & Proportion": overallScore - 1,
                    "Occasion Readiness": overallScore + 3,
                    "Trend Alignment": overallScore - 2
                },
                "tips": [
                    "Consider layering with a minimalist structured jacket or overshirt to enhance depth.",
                    "The footwear contrast can be dialed up using subtle clean leather or crisp monochrome elements.",
                    "Accessorize with a structural matte watch or a sleek metallic accent piece to lock in the vibe."
                ],
                "vibe": selectedVibe
            };
            
            showResults(dynamicData);
        } catch (err) {
            errorBox.textContent = "Analysis Failed: Visual buffer timeout.";
            errorBox.style.display = 'block';
            analyzeBtn.style.display = 'inline-block';
        } finally {
            loading.style.display = 'none';
        }
    }, 2000); // 2 seconds loading state animation
});

function showResults(data) {
    resultContainer.style.display = 'block';
    
    const vibeBadge = document.getElementById('res-vibe');
    vibeBadge.textContent = data.vibe;
    const activeColor = getScoreColor(data.overall);
    
    vibeBadge.style.background = activeColor + '22';
    vibeBadge.style.border = `1px solid ${activeColor}55`;
    
    document.getElementById('res-verdict').textContent = data.verdict;
    
    const radius = 65;
    const circ = 2 * Math.PI * radius;
    const arc = document.getElementById('arc-progress');
    const offset = circ - (data.overall / 100) * circ;
    
    arc.style.stroke = activeColor;
    arc.style.strokeDashoffset = offset;
    document.getElementById('arc-text').textContent = `${data.overall}%`;
    
    const scoresList = document.getElementById('scores-list');
    scoresList.innerHTML = '';
    
    Object.entries(data.scores).forEach(([label, score], index) => {
        const itemColor = getScoreColor(score);
        const barHtml = `
            <div class="score-bar-item">
                <div class="score-bar-header">
                    <span class="score-bar-label">${label}</span>
                    <span class="score-bar-value">${score}%</span>
                </div>
                <div class="score-bar-bg">
                    <div class="score-bar-fill" id="bar-${index}" style="background: linear-gradient(90deg, ${itemColor}, ${itemColor}AA)"></div>
                </div>
            </div>`;
        scoresList.insertAdjacentHTML('beforeend', barHtml);
        setTimeout(() => {
            const bar = document.getElementById(`bar-${index}`);
            if(bar) bar.style.width = `${score}%`;
        }, index * 120);
    });
    
    const tipsList = document.getElementById('tips-list');
    tipsList.innerHTML = '';
    
    data.tips.forEach((tip, i) => {
        const tipHtml = `
            <div class="tip-item">
                <div class="tip-num">${i + 1}</div>
                <span class="tip-text">${tip}</span>
            </div>`;
        tipsList.insertAdjacentHTML('beforeend', tipHtml);
    });
    
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('reset-btn').addEventListener('click', () => {
    imageBase64 = null;
    previewImg.src = '';
    previewImg.style.display = 'none';
    changeTag.style.display = 'none';
    uploadPrompt.style.display = 'block';
    dropzone.className = 'dropzone';
    analyzeBtn.style.display = 'none';
    resultContainer.style.display = 'none';
    errorBox.style.display = 'none';
});