// Sample playlist data
const playlist = [
    {
        id: 1,
        title: 'Summer Vibes',
        artist: 'The Jazz Collective',
        duration: '3:45',
        cover: 'https://via.placeholder.com/300?text=Summer+Vibes',
        url: null
    },
    {
        id: 2,
        title: 'Midnight Dreams',
        artist: 'Luna Echo',
        duration: '4:12',
        cover: 'https://via.placeholder.com/300?text=Midnight+Dreams',
        url: null
    },
    {
        id: 3,
        title: 'Electric Nights',
        artist: 'Neon Pulse',
        duration: '3:28',
        cover: 'https://via.placeholder.com/300?text=Electric+Nights',
        url: null
    },
    {
        id: 4,
        title: 'Ocean Waves',
        artist: 'Coastal Breeze',
        duration: '5:01',
        cover: 'https://via.placeholder.com/300?text=Ocean+Waves',
        url: null
    },
    {
        id: 5,
        title: 'Starlight Journey',
        artist: 'Galaxy Wanderers',
        duration: '4:33',
        cover: 'https://via.placeholder.com/300?text=Starlight+Journey',
        url: null
    },
    {
        id: 6,
        title: 'Urban Groove',
        artist: 'City Rhythms',
        duration: '3:56',
        cover: 'https://via.placeholder.com/300?text=Urban+Groove',
        url: null
    },
    {
        id: 7,
        title: 'Forest Serenity',
        artist: 'Nature Sounds',
        duration: '4:18',
        cover: 'https://via.placeholder.com/300?text=Forest+Serenity',
        url: null
    },
    {
        id: 8,
        title: 'Cosmic Adventure',
        artist: 'Space Explorers',
        duration: '3:42',
        cover: 'https://via.placeholder.com/300?text=Cosmic+Adventure',
        url: null
    }
];

// Player state
let currentTrack = 0;
let isPlaying = false;
let currentTime = 0;
let isShuffle = false;
let repeatMode = 0; // 0 = no repeat, 1 = repeat all, 2 = repeat one

// DOM Elements
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const volumeSlider = document.getElementById('volumeSlider');
const progressSlider = document.getElementById('progressSlider');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const albumArt = document.getElementById('albumArt');
const vinyl = document.querySelector('.vinyl');
const playlistBtn = document.getElementById('playlistBtn');
const playlistSidebar = document.getElementById('playlistSidebar');
const closePlaylist = document.getElementById('closePlaylist');
const playlistItems = document.getElementById('playlistItems');
const audioFileInput = document.getElementById('audioFileInput');

// Create overlay for playlist
const overlay = document.createElement('div');
overlay.className = 'overlay';
document.body.appendChild(overlay);

// Initialize player
function init() {
    renderPlaylist();
    updatePlayerUI();
    addEventListeners();
}

// Render playlist items
function renderPlaylist() {
    playlistItems.innerHTML = '';
    playlist.forEach((track, index) => {
        const item = document.createElement('div');
        item.className = `playlist-item ${index === currentTrack ? 'active' : ''}`;
        item.innerHTML = `
            <div class="playlist-item-title">${track.title}</div>
            <div class="playlist-item-artist">${track.artist}</div>
        `;
        item.addEventListener('click', () => {
            currentTrack = index;
            currentTime = 0;
            updatePlayerUI();
            play();
            closePlaylistSidebar();
        });
        playlistItems.appendChild(item);
    });
}

// Update player UI
function updatePlayerUI() {
    const track = playlist[currentTrack];
    songTitle.textContent = track.title;
    artistName.textContent = track.artist;
    albumArt.src = track.cover;
    durationEl.textContent = track.duration;
    updateProgress();
    updatePlaylistHighlight();
}

// Update playlist highlight
function updatePlaylistHighlight() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach((item, index) => {
        item.classList.toggle('active', index === currentTrack);
    });
}

// Play/Pause
function togglePlay() {
    if (!audioPlayer.src) {
        alert('Please upload an audio file first');
        return;
    }
    
    if (audioPlayer.paused) {
        audioPlayer.play();
        isPlaying = true;
    } else {
        audioPlayer.pause();
        isPlaying = false;
    }
    updatePlayButton();
    updateVinyl();
}

function play() {
    if (audioPlayer.src) {
        audioPlayer.play();
        isPlaying = true;
        updatePlayButton();
        updateVinyl();
    }
}

function pause() {
    audioPlayer.pause();
    isPlaying = false;
    updatePlayButton();
    updateVinyl();
}

function updatePlayButton() {
    const icon = playBtn.querySelector('i');
    icon.className = audioPlayer.paused ? 'fas fa-play' : 'fas fa-pause';
}

function updateVinyl() {
    vinyl.classList.toggle('active', !audioPlayer.paused);
}

// Update progress bar
function updateProgress() {
    if (audioPlayer.duration) {
        const percentage = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progress.style.width = percentage + '%';
        progressSlider.value = percentage;
    }
    
    const minutes = Math.floor(audioPlayer.currentTime / 60);
    const seconds = Math.floor(audioPlayer.currentTime % 60);
    currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function updateDuration() {
    const minutes = Math.floor(audioPlayer.duration / 60);
    const seconds = Math.floor(audioPlayer.duration % 60);
    durationEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    progressSlider.max = audioPlayer.duration;
}

// Next track
function nextTrack() {
    if (repeatMode === 2) {
        audioPlayer.currentTime = 0;
        audioPlayer.play();
    } else {
        if (isShuffle) {
            currentTrack = Math.floor(Math.random() * playlist.length);
        } else {
            currentTrack = (currentTrack + 1) % playlist.length;
        }
        updatePlayerUI();
    }
}

// Previous track
function prevTrack() {
    if (audioPlayer.currentTime > 3) {
        audioPlayer.currentTime = 0;
    } else {
        currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
        updatePlayerUI();
    }
}

// Toggle shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
}

// Toggle repeat
function toggleRepeat() {
    repeatMode = (repeatMode + 1) % 3;
    repeatBtn.classList.toggle('active', repeatMode > 0);
    
    if (repeatMode === 1) {
        repeatBtn.innerHTML = '<i class="fas fa-redo"></i><span style="font-size: 10px; position: absolute; margin-top: 8px;">All</span>';
    } else if (repeatMode === 2) {
        repeatBtn.innerHTML = '<i class="fas fa-redo"></i><span style="font-size: 10px; position: absolute; margin-top: 8px;">1</span>';
    } else {
        repeatBtn.innerHTML = '<i class="fas fa-redo"></i>';
    }
}

// Progress control
function setProgress(value) {
    if (audioPlayer.duration) {
        audioPlayer.currentTime = (value / 100) * audioPlayer.duration;
        updateProgress();
    }
}

// Volume control
function setVolume(value) {
    audioPlayer.volume = value / 100;
}

// Playlist sidebar
function openPlaylistSidebar() {
    playlistSidebar.classList.add('active');
    overlay.classList.add('active');
}

function closePlaylistSidebar() {
    playlistSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// Event listeners
function addEventListeners() {
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevTrack);
    nextBtn.addEventListener('click', nextTrack);
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    
    volumeSlider.addEventListener('input', (e) => {
        setVolume(e.target.value);
    });
    
    progressSlider.addEventListener('input', (e) => {
        setProgress(e.target.value);
    });
    
    playlistBtn.addEventListener('click', openPlaylistSidebar);
    closePlaylist.addEventListener('click', closePlaylistSidebar);
    overlay.addEventListener('click', closePlaylistSidebar);
    
    // Audio player events
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    audioPlayer.addEventListener('ended', nextTrack);
    audioPlayer.addEventListener('play', () => {
        isPlaying = true;
        updatePlayButton();
        updateVinyl();
    });
    audioPlayer.addEventListener('pause', () => {
        isPlaying = false;
        updatePlayButton();
        updateVinyl();
    });
    
    // File upload
    audioFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            audioPlayer.src = url;
            
            const fileName = file.name.replace(/\.[^/.]+$/, "");
            songTitle.textContent = fileName;
            artistName.textContent = 'Uploaded File';
            
            audioPlayer.play();
            isPlaying = true;
            updatePlayButton();
            updateVinyl();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlay();
        }
        if (e.code === 'ArrowRight') {
            nextTrack();
        }
        if (e.code === 'ArrowLeft') {
            prevTrack();
        }
    });
}

// Initialize on load
window.addEventListener('load', init);
