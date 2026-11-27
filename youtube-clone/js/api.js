const API_KEY = "AIzaSyDlSSGcH-yijVplp-nsUfQQ1liDdAyDC70";

const BASE_URL = "https://www.googleapis.com/youtube/v3";

const urlParams = new URLSearchParams(window.location.search);

const videoId = urlParams.get("v");

if (videoId) {

    const player = document.getElementById("video-player");

    if (player) {

        player.src = `https://www.youtube.com/embed/${videoId}`;

    }

}