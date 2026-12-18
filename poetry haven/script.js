
 // ===== POEM COLLECTION =====

const poems = [
    {
        title: "Whispers of Love",
        category: "love",
        author: "Poetry Haven",
        preview: "Love is a language spoken by the heart...",
        content: `Love is a language spoken by the heart,
A beautiful feeling that keeps us from apart.
Like stars that shine in the darkest night,
You make my world feel warm and bright.

Through every season, through every day,
Love finds a thousand things to say.
And even when the words are few,
My heart will always think of you.`
    },
    {
        title: "Silent Tears",
        category: "sadness",
        author: "Poetry Haven",
        preview: "Sometimes silence says everything...",
        content: `Sometimes silence says everything,
More than the words our lips can bring.
Behind a smile, a story stays,
Of quiet thoughts and cloudy days.

But even storms will fade away,
And bring the light of another day.`
    },
    {
        title: "Whispers of Nature",
        category: "nature",
        author: "Poetry Haven",
        preview: "The trees are dancing with the breeze...",
        content: `The trees are dancing with the breeze,
The birds are singing through the trees.
The flowers bloom beneath the sun,
A little reminder of life's beauty begun.`
    },
    {
        title: "You are my Favorite Chapter",
        category: "love",
        author: "Poetry Haven",
        preview: "Among the stories life has told...",
        content: `Among the stories life has told,
Among the memories I still hold,
You're the chapter I read twice,
A beautiful story, a rare surprise.

And if the pages ever end,
I'll treasure every word again.
For some stories are meant to stay,
Even when time takes them away.`
    },
    {
        title: "Between My Lines",
        category: "love",
        author: "Poetry Haven",
        preview: "I kept your name between my lines...",
        content: `I kept your name between my lines,
Hidden beneath these quiet rhymes.
I smiled whenever you came around,
While all my feelings made no sound.

Perhaps you'll never understand,
The love I held with an open hand.
But even if my heart remains unseen,
You were my favorite almost-dream.`
    },
    {
        title: "A Little Hope",
        category: "hope",
        author: "Poetry Haven",
        preview: "Even the darkest night will end...",
        content: `Even the darkest night will end,
And morning light will come again.
Every sunrise brings a chance,
For life to bloom and hearts to dance.`
    },
    {
        title: "Forever Friends",
        category: "friendship",
        author: "Poetry Haven",
        preview: "A friend is sunshine on a rainy day...",
        content: `A friend is sunshine on a rainy day,
Someone who never walks away.
Through silly laughs and memories made,
A beautiful bond that will never fade.`
    },
    {
        title: "Moonlight Dreams",
        category: "love",
        author: "Poetry Haven",
        preview: "Beneath the moon, I write your name...",
        content: `Beneath the moon, I write your name,
A gentle heart, a quiet flame.
The stars above begin to glow,
Like little secrets only we know.`
    },
    {
        title: "The Ocean's Song",
        category: "nature",
        author: "Poetry Haven",
        preview: "The ocean sings a timeless song...",
        content: `The ocean sings a timeless song,
Its waves have danced for ages long.
The salty breeze, the endless blue,
A world of wonders, fresh and new.`
    },
    {
        title: "Beautiful Beginnings",
        category: "hope",
        author: "Poetry Haven",
        preview: "Every ending starts anew...",
        content: `Every ending starts anew,
A different sky, a different view.
The road ahead may not be clear,
But there's a world of hope waiting near.`
    },
    {
        title: "A Friend Like You",
        category: "friendship",
        author: "Poetry Haven",
        preview: "Some people make the world feel bright...",
        content: `Some people make the world feel bright,
Like little stars that shine at night.
They bring us joy, they make us smile,
And make each moment more worthwhile.`
    },
    {
        title: "Pieces of Yesterday",
        category: "sadness",
        author: "Poetry Haven",
        preview: "Memories live in quiet places...",
        content: `Memories live in quiet places,
Hidden in familiar spaces.
A song, a street, a photograph,
Can bring a smile or make us laugh.`
    },
    {
        title: "If Love Had a Name",
        category: "love",
        author: "Poetry Haven",
        preview: "If love had a name, I'd call it you...",
        content: `If love had a name, I'd call it you,
In every little thing you say and do.
In every silence, in every prayer,
I'd find your presence everywhere.

If love were written across the sky,
I'd read your name as the stars passed by.
And even when the world turns blue,
My heart would still remember you.`
    }
];


// ===== WEBSITE INITIALIZATION =====

document.addEventListener("DOMContentLoaded", function () {

    const poemList = document.getElementById("poem-list");
    const searchInput = document.getElementById("search");
    const modal = document.getElementById("poem-modal");

    // Check required HTML elements
    if (!poemList || !searchInput || !modal) {
        console.error("Missing HTML elements. Check your IDs.");
        return;
    }


    // ===== LOAD PUBLISHED POEMS =====

    let publishedPoems = [];

    try {
        publishedPoems = JSON.parse(
            localStorage.getItem("publishedPoems") || "[]"
        );

        if (!Array.isArray(publishedPoems)) {
            publishedPoems = [];
        }

        // Mark saved visitor submissions
        publishedPoems = publishedPoems.map(function (poem) {
            return {
                ...poem,
                isPublished: true
            };
        });

    } catch (error) {
        console.error("Could not load saved poems:", error);
        publishedPoems = [];
    }


    // ===== GET ALL POEMS =====

    function getAllPoems() {
        return [...poems, ...publishedPoems];
    }


    // ===== DELETE PUBLISHED POEMS =====

    function deletePoem(poem) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this entry?"
        );

        if (!confirmDelete) {
            return;
        }

        publishedPoems = publishedPoems.filter(function (item) {
            return item !== poem;
        });

        localStorage.setItem(
            "publishedPoems",
            JSON.stringify(publishedPoems)
        );

        displayPoems(getAllPoems());

        alert("Entry successfully deleted. ♡");
    }


    // ===== PUBLISH A NEW POEM =====

    window.publishPoem = function () {

        const authorInput = document.getElementById("author-name");
        const titleInput = document.getElementById("poem-title");
        const categoryInput = document.getElementById("poem-category");
        const contentInput = document.getElementById("poem-content");
        const message = document.getElementById("publish-message");

        if (!authorInput || !titleInput || !categoryInput ||
            !contentInput || !message) {
            console.error("Publishing form elements are missing.");
            return;
        }

        const author = authorInput.value.trim();
        const title = titleInput.value.trim();
        const category = categoryInput.value;
        const content = contentInput.value.trim();

        // Validate required fields
        if (!author || !title || !content) {
            message.textContent =
                "Please complete all fields before publishing. ♡";
            return;
        }

        // Validate length
        if (title.length > 100 || author.length > 50 ||
            content.length > 5000) {
            message.textContent =
                "Please shorten your entry before publishing.";
            return;
        }

        // Validate category
        const allowedCategories = [
            "love",
            "sadness",
            "nature",
            "hope",
            "friendship"
        ];

        if (!allowedCategories.includes(category)) {
            message.textContent = "Please select a valid category.";
            return;
        }

        // Create new poem
        const newPoem = {
            title: title,
            category: category,
            author: author,
            preview: content.substring(0, 80) + "...",
            content: content,
            isPublished: true
        };

        // Save poem
        publishedPoems.push(newPoem);

        localStorage.setItem(
            "publishedPoems",
            JSON.stringify(publishedPoems)
        );

        // Refresh collection
        displayPoems(getAllPoems());

        // Clear form
        authorInput.value = "";
        titleInput.value = "";
        contentInput.value = "";

        message.textContent =
            "Your poem has been published! Thank you for sharing. ♡";

        // Go to poetry collection
        const poemsSection = document.getElementById("poems");

        if (poemsSection) {
            poemsSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    };


    // ===== DISPLAY POEMS =====

    function displayPoems(poemArray) {

        poemList.innerHTML = "";

        if (poemArray.length === 0) {

            const emptyMessage = document.createElement("p");

            emptyMessage.className = "no-poems";
            emptyMessage.textContent =
                "No poems found. Try another search. ♡";

            poemList.appendChild(emptyMessage);
            return;
        }

        poemArray.forEach(function (poem) {

            const card = document.createElement("div");
            card.className = "poem-card";

            // Poem title
            const heading = document.createElement("h3");
            heading.textContent = poem.title;

            // Writer's name
            const author = document.createElement("p");
            author.className = "poem-author";
            author.textContent =
                "Written by " + (poem.author || "Poetry Haven");

            // Poem preview
            const preview = document.createElement("p");
            preview.textContent = poem.preview || "";

            // Category
            const category = document.createElement("span");
            category.className = "category";
            category.textContent = poem.category;

            // Read more
            const readMore = document.createElement("p");
            readMore.className = "read-more";
            readMore.textContent = "Read poem ♡";

            card.append(
                heading,
                author,
                preview,
                category,
                readMore
            );

            // Delete button for visitor submissions
            if (poem.isPublished) {

                const deleteButton =
                    document.createElement("button");

                deleteButton.textContent = "Delete Entry";
                deleteButton.className = "delete-poem";

                deleteButton.addEventListener("click", function (event) {
                    event.stopPropagation();
                    deletePoem(poem);
                });

                card.appendChild(deleteButton);
            }

            // Open poem when card is clicked
            card.addEventListener("click", function () {
                openPoem(poem);
            });

            poemList.appendChild(card);
        });
    }


    // ===== FILTER POEMS =====

    window.filterPoems = function (category) {

        searchInput.value = "";

        const allPoems = getAllPoems();

        if (category === "all") {
            displayPoems(allPoems);
        } else {

            const filtered = allPoems.filter(function (poem) {
                return poem.category === category;
            });

            displayPoems(filtered);
        }
    };


    // ===== SEARCH POEMS =====

    window.searchPoems = function () {

        const keyword = searchInput.value.toLowerCase().trim();

        const filtered = getAllPoems().filter(function (poem) {

            return (poem.title || "").toLowerCase().includes(keyword) ||
                (poem.category || "").toLowerCase().includes(keyword) ||
                (poem.preview || "").toLowerCase().includes(keyword) ||
                (poem.content || "").toLowerCase().includes(keyword) ||
                (poem.author || "").toLowerCase().includes(keyword);

        });

        displayPoems(filtered);
    };


    // ===== OPEN POEM =====

    function openPoem(poem) {

        document.getElementById("modal-title").textContent =
            poem.title;

        document.getElementById("modal-category").textContent =
            "Category: " + poem.category;

        document.getElementById("modal-poem").textContent =
            poem.content;

        // Display writer's name if the element exists
        const modalAuthor = document.getElementById("modal-author");

        if (modalAuthor) {
            modalAuthor.textContent =
                "Written by " + (poem.author || "Poetry Haven");
        }

        modal.style.display = "flex";
    }


    // ===== CLOSE POEM =====

    window.closePoem = function () {
        modal.style.display = "none";
    };


    // ===== CLOSE WHEN CLICKING OUTSIDE =====

    window.addEventListener("click", function (event) {

        if (event.target === modal) {
            window.closePoem();
        }

    });


    // ===== ESCAPE KEY =====

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            window.closePoem();
        }

    });


    // ===== SHOW ALL POEMS ON START =====

    displayPoems(getAllPoems());

    console.log("Poetry Haven loaded successfully! ♡");

});
