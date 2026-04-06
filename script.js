const videoData = [
    { id: "L_LUpnjgPso", title: "Top 10 Web Dev Trends 2026", author: "Code Academy", views: "1M views", time: "2 days ago" },
    { id: "3JluqTojuME", title: "Nature Relaxation 4K", author: "Earth Scenes", views: "500K views", time: "1 week ago" },
    { id: "PkZNo7MFNFg", title: "How to Build a Website", author: "Dev Tips", views: "2M views", time: "1 month ago" }
];

const videoGrid = document.getElementById('video-grid');
const overlay = document.getElementById('videoPlayerOverlay');
const playerContainer = document.getElementById('playerContainer');

// 1. Show thumbnails on page load
function loadThumbnails() {
    videoGrid.innerHTML = videoData.map(video => `
        <div class="vid-list" onclick="openVideo('${video.id}')">
            <img src="https://img.youtube.com/vi/${video.id}/mqdefault.jpg">
            <div class="vid-info">
                <h3>${video.title}</h3>
                <p>${video.author}</p>
                <p>${video.views} • ${video.time}</p>
            </div>
        </div>
    `).join('');
}

// 2. Function to play the video
function openVideo(id) {
    overlay.style.display = "flex"; // Show the black background
    playerContainer.innerHTML = `
        <iframe width="100%" height="450" 
        src="https://www.youtube.com/embed/${id}?autoplay=1" 
        frameborder="0" allowfullscreen></iframe>
    `;
}

// 3. Function to close the video
function closeVideo() {
    overlay.style.display = "none"; // Hide the background
    playerContainer.innerHTML = ""; // Remove the video so sound stops
}

loadThumbnails();