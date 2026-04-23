const toggleBtn = document.getElementById('toggle-webcam');
const videoFeed = document.getElementById('video-feed');
const placeholder = document.getElementById('placeholder');
const scanLine = document.querySelector('.scan-line');
const imageUpload = document.getElementById('image-upload');
const uploadPreview = document.getElementById('upload-preview');
const resultsContainer = document.getElementById('results-container');

let webcamActive = false;

toggleBtn.addEventListener('click', () => {
    webcamActive = !webcamActive;
    
    if (webcamActive) {
        videoFeed.src = '/video_feed';
        videoFeed.style.display = 'block';
        uploadPreview.style.display = 'none';
        placeholder.style.display = 'none';
        scanLine.style.display = 'block';
        toggleBtn.innerHTML = '<span class="icon">⏹</span> Stop Webcam';
        toggleBtn.classList.add('btn-secondary');
        toggleBtn.classList.remove('btn-primary');
    } else {
        videoFeed.src = '';
        videoFeed.style.display = 'none';
        placeholder.style.display = 'flex';
        scanLine.style.display = 'none';
        toggleBtn.innerHTML = '<span class="icon">📹</span> Start Webcam';
        toggleBtn.classList.add('btn-primary');
        toggleBtn.classList.remove('btn-secondary');
    }
});

imageUpload.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show preview
    const reader = new FileReader();
    reader.onload = (event) => {
        uploadPreview.src = event.target.result;
        uploadPreview.style.display = 'block';
        videoFeed.style.display = 'none';
        placeholder.style.display = 'none';
        
        // Stop webcam if active
        if (webcamActive) {
            webcamActive = false;
            videoFeed.src = '';
            scanLine.style.display = 'none';
            toggleBtn.innerHTML = '<span class="icon">📹</span> Start Webcam';
            toggleBtn.classList.add('btn-primary');
            toggleBtn.classList.remove('btn-secondary');
        }
    };
    reader.readAsDataURL(file);

    // Upload and analyze
    const formData = new FormData();
    formData.append('image', file);

    resultsContainer.innerHTML = '<div class="empty-state">Analyzing image...</div>';

    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayResults(data.results);
        } else {
            resultsContainer.innerHTML = '<div class="empty-state">No faces detected.</div>';
        }
    } catch (error) {
        console.error('Error:', error);
        resultsContainer.innerHTML = '<div class="empty-state">Error analyzing image.</div>';
    }
});

function displayResults(results) {
    resultsContainer.innerHTML = '';
    results.forEach(res => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <div>
                <span class="emotion-tag">${res.label}</span>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: 100%"></div>
                </div>
            </div>
            <div class="icon">🔍</div>
        `;
        resultsContainer.appendChild(card);
    });
}
