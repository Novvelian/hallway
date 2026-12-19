// Hallway JavaScript — we start this on Day 3
//console.log("Hello from Hallway!");
//
//const likeButtons = document.querySelectorAll(".like-btn");
//
//likeButtons.forEach(function (button) {
//    button.addEventListener("click", function () {
//        const post = button.closest(".post");
//        const countEl = post.querySelector(".like-count");
//        let count = Number(countEl.textContent);
//        if (button.classList.contains("liked")) {
//            button.classList.remove("liked");
//            button.textContent = "💞";
//            count = count - 1;
//        } else {
//            button.classList.add("liked");
//            button.textContent = "👍";
//            count = count + 1;
//        }
//
//        countEl.textContent = count;
//    });
//});


const starterPosts = [
    {
        id: 1,
        username: "robotics_club",
        location: "Room 214",
        image: "images/robotics.jpg",
        caption: "Our bot made it to regionals!",
        likes: 24,
        liked: false,
        time: "2 hours ago"
    },
    {
        id: 2,
        username: "student_council",
        location: "Main Gym",
        image: "images/pep-rally.jpg",
        caption: "Pep rally Friday. Wear school colors!",
        likes: 87,
        liked: false,
        time: "5 hours ago"
    },
    {
        id: 3,
        username: "art_dept",
        location: "Art Wing",
        image: "images/art-show.jpg",
        caption: "Spring art show is up. Come see it after school",
        likes: 41,
        liked: false,
        time: "1 day ago"
    },
    {
        id:4,
        username: "lions_soccer",
        location: "North Field",
        image: "images/soccer.jpg",
        caption: "3-1 win tonight! Thanks for coming out",
        likes: 63,
        liked: false,
        time: "2 days ago"
    }
];

let posts = starterPosts;

const feed = document.querySelector("#feed");

function createPostHTML(post) {
    let heart = "💞"
    let likedClass = "";
    if (post.liked) {
        heart = "💞";
        likedClass = "liked";
    }

    return `
    <article class="post" data-id="${post.id}">
        <div class="post-header">
            <div class="avatar">${post.username[0].toUpperCase()}</div>
            <div>
                <p class="username">${post.username}</p>
                <p class="location">${post.location}</p>
            </div>
        </div>
        <div class="img-wrap">
            <img class="post-img" src="${post.image}" alt="${post.caption}">
            <div class="big-heart">💞</div>
        </div>
        <div class="post-actions">
            <button class="like-btn ${likedClass}">${heart}</button>
            <button class="icon-btn">💬</button>
            <button class="icon-btn">↗</button>
        </div>
        <p class="likes"><span class="like-count">${post.likes}</span> likes</p>
        <p class="caption"><strong>${post.username}</strong> ${post.caption}</p>
        <p class="time">${post.time}</p>
    </article>
    `;
}

function renderFeed() {
    feed.innerHTML = "";
    posts.forEach(function (post) {
        feed.innerHTML += createPostHTML(post);
    })
}

function toggleLike(postEl) {
    const id = Number(postEl.dataset.id);
    const post = posts.find(function (p) {
        return p.id === id;
    });
    
    post.liked = !post.liked;
    if (post.liked) {
        post.likes = post.likes + 1;
    } else {
        post.likes = post.likes - 1;
    }
    const button = postEl.querySelector(".like-btn");
    button.classList.toggle("liked");
    if (post.liked) {
        button.textContent = "👍";
    } else {
        button.textContent = "💞";
    }
    postEl.querySelector(".like-count").textContent = post.likes;
}

feed.addEventListener("click", function (event) {
    const likeBtn = event.target.closest(".like-btn");
    if (likeBtn) {
        toggleLike(likeBtn.closest(".post"));
    }
});

feed.addEventListener("dblclick", function (event) {
    if (event.target.classList.contains("post-img")) {
        const postEl = event.target.closest(".post");
        const button = postEl.querySelector(".like-btn");

        if (!button.classList.contains("liked")) {
            toggleLike(postEl);
        }

        const bigHeart = postEl.querySelector(".big-heart");
        bigHeart.classList.add("show");
        setTimeout(function () {
            bigHeart.classList.remove("show");
        }, 800);
    }
});

renderFeed();