console.log("home.js is working");

let nextPageToken = "";


async function getVideos() {

    const url = `${BASE_URL}/search?part=snippet&type=video&q=India&order=date&maxResults=50&key=${API_KEY}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log("Home API data:", data);

        nextPageToken = data.nextPageToken || "";

        displayVideos(data.items);

    } catch (error) {

        console.log("Home Error:", error);

    }
}


function displayVideos(videos) {

    const container = document.getElementById("video-container");

    container.innerHTML = "";

    videos.forEach(video => {

        const videoCard = document.createElement("div");

        videoCard.classList.add("video-card");


        videoCard.onclick = function () {

            window.location.href = `watch.html?v=${video.id.videoId}`;

        };


        videoCard.innerHTML = `

            <img
                class="thumbnail"
                src="${video.snippet.thumbnails.high.url}"
                alt="${video.snippet.title}"
            >

            <div class="video-title">
                ${video.snippet.title}
            </div>

            <div class="channel-name">
                ${video.snippet.channelTitle}
            </div>

            <div class="video-info">
                ${new Date(video.snippet.publishedAt).toLocaleDateString()}
            </div>

        `;


        container.appendChild(videoCard);

    });

}


getVideos();