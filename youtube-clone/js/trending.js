console.log("trending.js is working");


async function getTrendingVideos() {

    const url = `${BASE_URL}/videos?part=snippet,statistics&chart=mostPopular&regionCode=IN&maxResults=20&key=${API_KEY}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log("Trending API data:", data);

        displayTrendingVideos(data.items);

    } catch (error) {

        console.log("Trending Error:", error);

    }
}


function displayTrendingVideos(videos) {

    const container = document.getElementById("trending-container");

    container.innerHTML = "";

    videos.forEach(video => {

        const videoCard = document.createElement("div");

        videoCard.classList.add("video-card");


        videoCard.onclick = function () {

            window.location.href = `watch.html?v=${video.id}`;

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
                ${Number(video.statistics.viewCount).toLocaleString()} views
            </div>

        `;


        container.appendChild(videoCard);

    });
}


getTrendingVideos();