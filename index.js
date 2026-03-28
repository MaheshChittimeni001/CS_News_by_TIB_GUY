let RSS_FEEDS = [
    { name: "The Hacker News", url: "https://thehackernews.com/rss.xml" },
    { name: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/" },
    { name: "Dark Reading", url: "https://www.darkreading.com/rss.xml" }
];

const RSS_TO_JSON = "https://api.rss2json.com/v1/api.json?rss_url=";

const newsList = document.getElementById("news");
const loading = document.getElementById("loading");

let allNews = [];

async function loadNews() {
    loading.style.display = "block";
    newsList.innerHTML = "";
    allNews = [];

    try {
        for (let feed of RSS_FEEDS) {
            const response = await fetch(RSS_TO_JSON + feed.url);
            const data = await response.json();

            if (!data.items) continue;

            const articles = data.items.map(item => ({
                title: item.title,
                link: item.link,
                date: new Date(item.pubDate),
                source: feed.name
            }));

            allNews = allNews.concat(articles);
        }

        allNews.sort((a, b) => b.date - a.date);

        loading.style.display = "none";
        displayNews(allNews.slice(0, 20));

    } catch (error) {
        loading.textContent = "Failed to load news.";
        console.error(error);
    }
}

function displayNews(newsArray) {
    newsList.innerHTML = "";

    if (newsArray.length === 0) {
        newsList.innerHTML = "<p>No news found for selected dates.</p>";
        return;
    }

    newsArray.forEach(article => {
        const li = document.createElement("li");
        li.innerHTML = `
            <a href="${article.link}" target="_blank">
                ${article.title}
            </a>
            <br>
            <small>📰 ${article.source} | 🕒 ${article.date.toDateString()}</small>
        `;
        newsList.appendChild(li);
    });
}

function filterNews() {
    const startValue = document.getElementById("startDate").value;
    const endValue = document.getElementById("endDate").value;

    if (!startValue || !endValue) {
        alert("Please select both dates.");
        return;
    }

    const startDate = new Date(startValue);
    const endDate = new Date(endValue);

    const filtered = allNews.filter(article =>
        article.date >= startDate && article.date <= endDate
    );

    displayNews(filtered);
}

function resetFilter() {
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";
    displayNews(allNews.slice(0, 20));
}

// function addNewSource() {
//     const name = document.getElementById("newSourceName").value.trim();
//     const url = document.getElementById("newSourceUrl").value.trim();

//     if (!name || !url) {
//         alert("Please enter both source name and RSS URL.");
//         return;
//     }

//     RSS_FEEDS.push({ name: name, url: url });

//     document.getElementById("newSourceName").value = "";
//     document.getElementById("newSourceUrl").value = "";

//     alert("New source added successfully!");
//     loadNews();
// }

function addNewSource() {
    const name = document.getElementById("newSourceName").value.trim();
    const url = document.getElementById("newSourceUrl").value.trim();

    if (!name || !url) {
        alert("Please enter both source name and RSS URL.");
        return;
    }

    // 🔎 Check for duplicate URL
    const alreadyExists = RSS_FEEDS.some(feed => feed.url === url);

    if (alreadyExists) {
        alert("This RSS source is already added!");
        return;
    }

    RSS_FEEDS.push({ name: name, url: url });

    document.getElementById("newSourceName").value = "";
    document.getElementById("newSourceUrl").value = "";

    alert("New source added successfully!");
    loadNews();
}







loadNews();
