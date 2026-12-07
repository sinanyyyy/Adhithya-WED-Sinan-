
/* ===================================
   SINAN x ADHITHYA - DREAM WORLD
   MAIN JAVASCRIPT
=================================== */

const $ = (id) => document.getElementById(id);

const saveData = (key, value) => {
    localStorage.setItem(
        "sinanAdhithya_" + key,
        JSON.stringify(value)
    );
};

const loadData = (key) => {
    try {
        return JSON.parse(
            localStorage.getItem("sinanAdhithya_" + key)
        ) || [];
    } catch {
        return [];
    }
};

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const proposal = document.getElementById("proposal");
const noPage = document.getElementById("noPage");
const mainWebsite = document.getElementById("mainWebsite");

// YES BUTTON
yesButton.addEventListener("click", () => {

    localStorage.setItem("proposalAnswer", "Yes");

    proposal.classList.add("hidden");

    noPage.classList.add("hidden");

    mainWebsite.classList.remove("hidden");

    window.scrollTo(0, 0);

});

// NO BUTTON
noButton.addEventListener("click", () => {

    localStorage.setItem("proposalAnswer", "No");

    proposal.classList.add("hidden");

    mainWebsite.classList.add("hidden");

    noPage.classList.remove("hidden");

    window.scrollTo(0, 0);

});


/* 2. MOBILE NAVIGATION */

$("menuToggle").addEventListener("click", () => {
    $("navLinks").classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        $("navLinks").classList.remove("open");
    });
});

/* 3. REUSABLE CHOICE CARD SYSTEM */

function createChoiceCards(elementId, items, storageKey) {

    const container = $(elementId);

    if (!container) return;

    const saved = loadData(storageKey);

    items.forEach(item => {

        const card = document.createElement("article");

        card.className = "choice-card";

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <div class="choice-info">
                <h3>${item.icon || "♥"} ${item.name}</h3>
                <p>${item.description}</p>
                <span class="select-label">TAP TO SELECT ♥</span>
            </div>
        `;

        if (saved.includes(item.name)) {
            card.classList.add("selected");
            card.querySelector(".select-label").textContent =
                "✓ SELECTED";
        }

        card.addEventListener("click", () => {

            let selected = loadData(storageKey);

            if (selected.includes(item.name)) {
                selected = selected.filter(
                    value => value !== item.name
                );

                card.classList.remove("selected");

                card.querySelector(".select-label").textContent =
                    "TAP TO SELECT ♥";

            } else {

                selected.push(item.name);

                card.classList.add("selected");

                card.querySelector(".select-label").textContent =
                    "✓ SELECTED";
            }

            saveData(storageKey, selected);

        });

        container.appendChild(card);

    });

}

/* 4. MOVIE WORLD */

const movies = [
    {
        name: "Romantic Movies",
        icon: "💕",
        description: "Beautiful love stories and emotional moments.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
    },
    {
        name: "Comedy Movies",
        icon: "😂",
        description: "Laughing together and enjoying funny moments.",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728"
    },
    {
        name: "Action Movies",
        icon: "🔥",
        description: "Adventure, excitement and action.",
        image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1"
    },
    {
        name: "Thriller Movies",
        icon: "🎬",
        description: "Mystery, suspense and unexpected twists.",
        image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f"
    },
    {
        name: "Family Movies",
        icon: "🏡",
        description: "Heartwarming stories to enjoy together.",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26"
    },
    {
        name: "Horror Movies",
        icon: "👻",
        description: "Scary stories and exciting experiences.",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c"
    },
    {
        name: "Animation Movies",
        icon: "✨",
        description: "Beautiful animated adventures.",
        image: "https://images.unsplash.com/photo-1535016120720-40c646be5580"
    },
    {
        name: "Drama Movies",
        icon: "🎭",
        description: "Powerful stories and emotional performances.",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    }
];

createChoiceCards("movieGrid", movies, "movies");

/* 5. DATE IDEAS */

const dates = [
    {
        name: "Candlelight Dinner",
        icon: "🕯️",
        description: "A romantic dinner together.",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    },
    {
        name: "Beach Walk",
        icon: "🌊",
        description: "Walking beside the sea.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
        name: "Movie Date",
        icon: "🎬",
        description: "Watching favourite movies.",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
        name: "Coffee Date",
        icon: "☕",
        description: "Coffee and long conversations.",
        image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31"
    },
    {
        name: "Night Drive",
        icon: "🚗",
        description: "A peaceful drive together.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455"
    },
    {
        name: "Sunset Picnic",
        icon: "🌅",
        description: "Food, nature and beautiful sunsets.",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8"
    }
];

createChoiceCards("dateGrid", dates, "dates");

/* 6. WEDDING STYLES */

const weddings = [
    {
        name: "Kerala Traditional",
        description: "Traditional Kerala wedding atmosphere.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552"
    },
    {
        name: "Royal Wedding",
        description: "Grand royal decoration and celebration.",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3"
    },
    {
        name: "Beach Wedding",
        description: "A beautiful ceremony beside the ocean.",
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed"
    },
    {
        name: "Garden Wedding",
        description: "Flowers, greenery and open spaces.",
        image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde"
    },
    {
        name: "Destination Wedding",
        description: "A special celebration away from home.",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865"
    },
    {
        name: "Minimal Wedding",
        description: "Simple, elegant and beautiful.",
        image: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6"
    }
];

createChoiceCards("weddingGrid", weddings, "weddings");

/* 7. BRIDAL STYLE */

const bridal = [
    {
        name: "Kerala Kasavu",
        description: "Traditional Kerala bridal inspiration.",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8"
    },
    {
        name: "Red Bridal Look",
        description: "Classic traditional bridal style.",
        image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261"
    },
    {
        name: "Royal Bridal Look",
        description: "Elegant royal wedding fashion.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f"
    },
    {
        name: "Modern Bridal Look",
        description: "A modern and elegant style.",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b"
    }
];

createChoiceCards("bridalGrid", bridal, "bridal");

/* 8. GROOM STYLE */

const groom = [
    {
        name: "Traditional Mundu",
        description: "Classic Kerala groom style.",
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7"
    },
    {
        name: "Classic Suit",
        description: "Elegant formal wedding look.",
        image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc"
    },
    {
        name: "Royal Sherwani",
        description: "Traditional royal outfit inspiration.",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"
    },
    {
        name: "Modern Style",
        description: "Contemporary groom fashion.",
        image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e"
    }
];

createChoiceCards("groomGrid", groom, "groom");

/* 9. WEDDING DECORATION */

const decor = [
    {
        name: "Flower Decoration",
        description: "A beautiful floral wedding stage.",
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e"
    },
    {
        name: "Fairy Lights",
        description: "Romantic lights and magical atmosphere.",
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed"
    },
    {
        name: "Royal Stage",
        description: "Grand wedding decoration inspiration.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552"
    },
    {
        name: "Minimal Decor",
        description: "Simple and classy decoration.",
        image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde"
    }
];

createChoiceCards("decorGrid", decor, "decor");

/* 10. PHOTOGRAPHY */

const photos = [
    {
        name: "Cinematic Photography",
        description: "Movie-style wedding memories.",
        image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b"
    },
    {
        name: "Traditional Photography",
        description: "Beautiful family moments.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc"
    },
    {
        name: "Candid Photography",
        description: "Natural and emotional moments.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552"
    },
    {
        name: "Pre-wedding Shoot",
        description: "Special memories before the wedding.",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8"
    }
];

createChoiceCards("photoGrid", photos, "photography");

/* 11. TRAVEL DESTINATIONS */

const destinations = [
    ["Goa", "Beaches and sunsets", "photo-1512343879784-a960bf40e7f2"],
    ["Wayanad", "Green mountains and waterfalls", "photo-1511497584788-876760111969"],
    ["Kashmir", "Lakes and snow mountains", "photo-1500530855697-b586d89ba3ee"],
    ["Manali", "Snow and mountain adventures", "photo-1464822759023-fed622ff2c3b"],
    ["Munnar", "Tea gardens and misty hills", "photo-1472396961693-142e6e269027"],
    ["Ooty", "Beautiful Nilgiri hills", "photo-1500534623283-312aade485b7"],
    ["Jaipur", "Palaces and royal heritage", "photo-1599661046827-dacff0c0f09a"],
    ["Agra", "The beautiful Taj Mahal", "photo-1564507592333-c60657eea523"],
    ["Andaman", "Island and ocean adventures", "photo-1518837695005-2083093ee35b"],
    ["Alleppey", "Houseboats and backwaters", "photo-1602216056096-3b40cc0c9944"],
    ["Darjeeling", "Tea gardens and mountains", "photo-1500534623283-312aade485b7"],
    ["Coorg", "Coffee plantations and nature", "photo-1470252649378-9c29740c9fa8"]
];

const travelGrid = $("travelGrid");

destinations.forEach(([name, description, photo]) => {

    const card = document.createElement("article");

    card.className = "travel-card";

    card.innerHTML = `
        <img
            src="https://images.unsplash.com/${photo}?auto=format&fit=crop&w=700&q=80"
            alt="${name}"
            loading="lazy"
        >
        <div class="travel-overlay">
            <h3>${name}</h3>
            <p>${description}</p>
            <span>Explore Together ♥</span>
        </div>
    `;

    card.addEventListener("click", () => {

        let selected = loadData("destinations");

        if (!selected.includes(name)) {
            selected.push(name);
        } else {
            selected = selected.filter(item => item !== name);
        }

        saveData("destinations", selected);

        card.classList.toggle("selected");

        alert(name + " dream destination selection updated ❤️");

    });

    travelGrid.appendChild(card);

});

/* 12. HONEYMOON */

const honeymoon = [
    {
        name: "Maldives",
        description: "Beautiful island experience.",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8"
    },
    {
        name: "Switzerland",
        description: "Mountains and beautiful scenery.",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7"
    },
    {
        name: "Bali",
        description: "Tropical paradise.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4"
    },
    {
        name: "Kashmir",
        description: "Romantic mountain getaway.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    }
];

createChoiceCards("honeymoonGrid", honeymoon, "honeymoon");

/* 13. DREAM HOME */

const homes = [
    {
        name: "Modern Villa",
        description: "Spacious and modern dream home.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    },
    {
        name: "Kerala House",
        description: "Traditional Kerala home inspiration.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
        name: "Luxury Home",
        description: "A beautiful luxury home.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
    },
    {
        name: "Garden Home",
        description: "A home surrounded by nature.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"
    }
];

createChoiceCards("homeGrid", homes, "homes");

/* 14. INTERIORS */

const interiors = [
    {
        name: "Dream Bedroom",
        description: "Peaceful and beautiful bedroom.",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
    },
    {
        name: "Modern Kitchen",
        description: "A kitchen for cooking together.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
        name: "Living Room",
        description: "A comfortable family space.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
    },
    {
        name: "Garden",
        description: "A peaceful green garden.",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b"
    }
];

createChoiceCards("interiorGrid", interiors, "interiors");

/* 15. FOOD */

const foods = [
    {
        name: "Biriyani",
        description: "A favourite meal to enjoy together.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c"
    },
    {
        name: "Pizza Night",
        description: "A fun evening with pizza.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    },
    {
        name: "Homemade Food",
        description: "Cooking delicious meals at home.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554"
    },
    {
        name: "Desserts",
        description: "Sweet moments and sweet treats.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777"
    },
    {
        name: "Pasta",
        description: "A delicious pasta date.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601"
    },
    {
        name: "Breakfast Together",
        description: "A peaceful morning breakfast.",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666"
    }
];

createChoiceCards("foodGrid", foods, "food");

/* 16. LIFESTYLE */

const lifestyles = [
    {
        name: "Peaceful Life",
        description: "A simple and happy everyday life.",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8"
    },
    {
        name: "Adventure Life",
        description: "New places and exciting experiences.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },
    {
        name: "Family Time",
        description: "Spending quality time with family.",
        image: "https://images.unsplash.com/photo-1511895426328-dc8714191300"
    },
    {
        name: "Career & Dreams",
        description: "Supporting each other's ambitions.",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
    }
];

createChoiceCards("lifestyleGrid", lifestyles, "lifestyle");

/* 17. HOBBIES */

const hobbies = [
    {
        name: "Photography",
        description: "Capturing beautiful moments.",
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d"
    },
    {
        name: "Gardening",
        description: "Growing plants together.",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b"
    },
    {
        name: "Music",
        description: "Enjoying favourite songs.",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81"
    },
    {
        name: "Fitness",
        description: "Staying active and healthy together.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
    },
    {
        name: "Shopping",
        description: "Exploring shops and markets.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b"
    },
    {
        name: "Reading",
        description: "Quiet time with favourite books.",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66"
    }
];

createChoiceCards("hobbyGrid", hobbies, "hobbies");

/* 18. PARTNER QUALITIES */

const qualities = [
    "Honesty",
    "Respect",
    "Loyalty",
    "Kindness",
    "Good Communication",
    "Understanding",
    "Sense of Humour",
    "Emotional Support",
    "Trust",
    "Patience",
    "Responsibility",
    "Ambition",
    "Family Values",
    "Independence",
    "Friendship",
    "Romance"
];

const qualitiesGrid = $("qualitiesGrid");

qualities.forEach(quality => {

    const label = document.createElement("label");

    label.className = "quality-option";

    label.innerHTML = `
        <input type="checkbox" value="${quality}">
        <span>${quality}</span>
    `;

    if (loadData("qualities").includes(quality)) {
        label.querySelector("input").checked = true;
    }

    qualitiesGrid.appendChild(label);

});

$("saveQualities").addEventListener("click", () => {

    const selected = [...qualitiesGrid.querySelectorAll(
        "input:checked"
    )].map(input => input.value);

    saveData("qualities", selected);

    alert("Your preferences have been saved on this device. ❤️");

});

/* 19. RELATIONSHIP QUESTIONS */

$("saveQuestions").addEventListener("click", () => {

    const answers = {
        communication: $("communication").value,
        future: $("future").value,
        important: $("important").value
    };

    saveData("questions", answers);

    alert("Your answers have been saved on this device. ❤️");

});

/* 20. WEEKEND IDEAS */

const weekends = [
    {
        name: "Mountain Weekend",
        description: "A peaceful weekend in the hills.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },
    {
        name: "Beach Weekend",
        description: "Relaxing beside the sea.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
        name: "Home Weekend",
        description: "Movies, cooking and relaxing.",
        image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103"
    },
    {
        name: "City Adventure",
        description: "Exploring a new city.",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390"
    }
];

createChoiceCards("weekendGrid", weekends, "weekends");

/* 21. SCROLL REVEAL ANIMATION */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

/* 22. PWA SERVICE WORKER */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./service-worker.js")
            .catch(error => {
                console.log("PWA registration failed:", error);
            });

    });

}

console.log("SINAN x ADHITHYA DREAM WORLD READY ❤️");
