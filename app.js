/* ==========================================================================
   BIBLIO-SEARCH // APPLICATION LOGIC CORE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- High-Fidelity Book & Novel Database ---
    const bookDatabase = [
        {
            id: 1,
            title: "Dune",
            author: "Frank Herbert",
            subject: "Sci-Fi",
            pages: 604,
            year: 1965,
            rating: 4.8,
            synopsis: "Set on the harsh desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble house, who must navigate betrayal, colossal sandworms, and a volatile sacred spice to lead a rebellion and fulfill a galactic prophecy.",
            chapters: {
                1: "<p><b>Chapter 1: The Gom Jabbar</b></p><p>A beginning is the time for taking the most delicate care that the balances are correct. This every sister of the Bene Gesserit knows. To begin your study of the life of Muad'Dib, then, take care that you first place him in his time: born in the 57th year of the Padishah Emperor, Shaddam IV. And place him most especially in his place on the planet Caladan, where he lived all his fifteen years. Caladan, the ancestral home of House Atreides...</p><p>In the week before they departed for Arrakis, when all the final scurrying had reached a nearly unbearable frenzy, an old crone came to visit the mother of the boy Paul. Her name was Reverend Mother Gaius Helen Mohiam, and she carried the deadly Gom Jabbar in her pocket, a test of human awareness that Paul would have to face before dawn.</p>",
                2: "<p><b>Chapter 2: The Desert of Arrakis</b></p><p>To secure the spice Melange, Paul must understand the Fremen. The desert holds secrets deeper than the Imperial cartographers ever mapped. The wind on Arrakis blew with a constant, grating whisper, carrying fine red dust that coated the seals of their stillsuits.</p><p>'We must adapt or perish, Father,' Paul said, looking out over the shield wall at the vast, shimmering expanse of the Great Flat. Below them, a spice harvester crawled like a metallic beetle, pursued by a colossal sand-ripple that could only mean one thing: a worm was coming.</p>"
            },
            reviews: [
                { user: "Paul_Atreides", stars: 5, comment: "An accurate depiction of Arrakis. The spice must flow!" },
                { user: "SciFi_Reader", stars: 5, comment: "Absolute masterpiece of worldbuilding. Best sci-fi novel ever written." }
            ]
        },
        {
            id: 2,
            title: "Neuromancer",
            author: "William Gibson",
            subject: "Sci-Fi",
            pages: 271,
            year: 1984,
            rating: 4.6,
            synopsis: "Case, a washed-up computer hacker who was banned from the matrix, is hired by a mysterious employer for a high-stakes final run targeting a powerful artificial intelligence, charting the birth of cyberpunk.",
            chapters: {
                1: "<p><b>Chapter 1: Chiba City Blues</b></p><p>The sky above the port was the color of television, tuned to a dead channel. 'It's not like I'm using,' Case heard someone say, as he shouldered his way through the crowd at the Chatsubo. 'It's like my body's developed this massive drug deficiency.'</p><p>Case sat at a corner table under a dim red neon bulb. His deck was gone, his neural pathways burned out by a mycotoxin injected by his former employers in Chiba. He was trapped in the physical world, the 'meat', unable to access the neon grid of the matrix. But tonight, a girl named Molly with mirror-shades surgically sealed to her face was watching him from the bar.</p>",
                2: "<p><b>Chapter 2: The Screaming Target</b></p><p>Molly led Case through the rain-slicked alleys of Chiba to a cheap hotel where Armitage was waiting. Armitage was a man constructed of military posture and synthetic secrets. He offered Case a deal: cure his neural damage in exchange for a hacking run into a corporate mainframe in Chiba. The catch? Sacs of mycotoxin were placed in his arteries, ready to dissolve if he failed.</p>"
            },
            reviews: [
                { user: "Cyber_Punk", stars: 5, comment: "Gibson defined a whole genre with this. The writing is incredibly dense and stylish." }
            ]
        },
        {
            id: 3,
            title: "1984",
            author: "George Orwell",
            subject: "Classics",
            pages: 328,
            year: 1949,
            rating: 4.7,
            synopsis: "A chilling dystopian novel following Winston Smith, a low-ranking member of the Party in Oceania, who dares to rebel against the all-seeing Big Brother through a secret love affair and forbidden thoughts.",
            chapters: {
                1: "<p><b>Chapter 1: Big Brother is Watching</b></p><p>It was a bright cold day in April, and the clocks were striking thirteen. Winston Smith, his chin nuzzled into his breast in an effort to escape the vile wind, slipped quickly through the glass doors of Victory Mansions, though not quickly enough to prevent a swirl of gritty dust from entering along with him.</p><p>The hallway smelt of boiled cabbage and old rag mats. At one end of it a colored poster, too large for indoor display, had been tacked to the wall. It depicted simply an enormous face, more than a meter wide: the face of a man of about forty-five, with a heavy black mustache and ruggedly handsome features. Big Brother Is Watching You, the caption ran.</p>",
                2: "<p><b>Chapter 2: The Forbidden Diary</b></p><p>Winston woke up with the word 'Doublethink' on his lips. In the alcove of his small apartment, out of reach of the telescreen's active lens, he opened a book with creamy paper he had bought in a junk-shop. With a trembling hand, he dipped his pen into ink and wrote: DOWN WITH BIG BROTHER. It was a thoughtcrime, punishable by vaporization.</p>"
            },
            reviews: [
                { user: "Winston_S", stars: 4, comment: "A warning to humanity. Incredibly relevant even today." }
            ]
        },
        {
            id: 4,
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            subject: "Classics",
            pages: 180,
            year: 1925,
            rating: 4.5,
            synopsis: "Told through the perspective of Nick Carraway, this novel explores themes of wealth, love, and the disillusionment of the American Dream in the Roaring Twenties through the tragic life of Jay Gatsby.",
            chapters: {
                1: "<p><b>Chapter 1: Advice from Father</b></p><p>In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since. 'Whenever you feel like criticizing any one,' he told me, 'just remember that all the people in this world haven't had the advantages that you've had.'</p><p>He didn't say any more but we've always been unusually communicative in a reserved way, and I understood that he meant a great deal more than that. In consequence I'm inclined to reserve all judgments, a habit that has opened up many curious natures to me. And so I came to New York, renting a bungalow in West Egg next to a colossal mansion owned by Jay Gatsby.</p>",
                2: "<p><b>Chapter 2: The Valley of Ashes</b></p><p>About half-way between West Egg and New York the motor road hastily joins the railroad and runs beside it for a quarter of a mile, so as to shrink away from a desolate area of land. This is a valley of ashes—a fantastic farm where ashes grow like wheat into ridges and hills and grotesque gardens; where ashes take the forms of houses and chimneys...</p>"
            },
            reviews: [
                { user: "Nick_C", stars: 5, comment: "Fitzgerald's prose is poetry. Gatsby's green light shines forever." }
            ]
        },
        {
            id: 5,
            title: "JavaScript: The Good Parts",
            author: "Douglas Crockford",
            subject: "Technology",
            pages: 172,
            year: 2008,
            rating: 4.4,
            synopsis: "An essential programming guide that sifts through the bad and cluttered features of JavaScript to isolate the elegant, robust, and highly functional subset of the language.",
            chapters: {
                1: "<p><b>Chapter 1: Beautiful JavaScript</b></p><p>Most programming languages contain good parts and bad parts. JavaScript has more than its share of bad parts, having been developed in a rush of ten days in 1995. But hidden beneath the clutter is an extraordinarily powerful, elegant programming language based on Lisp-like ideas, dynamic objects, and prototypal inheritance.</p><p>By sticking to the good parts—such as functions as first-class objects, loose typing, and dynamic objects—we can write highly reliable, simple, and clean code that is easy to maintain and scale.</p>",
                2: "<p><b>Chapter 2: Functions and Closures</b></p><p>Functions are the modular building blocks of JavaScript. They are first-class objects, meaning they can be passed as arguments, returned from other functions, and stored in variables. A closure is the combination of a function bundled together with references to its surrounding state.</p><p>Closures allow JavaScript programmers to implement private variables and modular patterns, securing data from external scopes.</p>"
            },
            reviews: [
                { user: "Web_Dev_Max", stars: 5, comment: "Every JS developer must read this book. Short, concise, and incredibly helpful." }
            ]
        },
        {
            id: 6,
            title: "Clean Code",
            author: "Robert C. Martin",
            subject: "Technology",
            pages: 464,
            year: 2008,
            rating: 4.7,
            synopsis: "A seminal software development manual detailing principles, patterns, and practices for writing readable, maintainable, and highly efficient clean code.",
            chapters: {
                1: "<p><b>Chapter 1: What is Clean Code?</b></p><p>There are two reasons to read this book: first, you are a programmer; second, you want to be a better programmer. Good. We need better programmers. Bad code can function, but as it accumulates, it slows down development teams, leading to massive technical debt and software failures.</p><p>Clean code is code that has been taken care of. It is simple, direct, and reads like well-written prose. It never obscures the designer's intent, but rather is full of crisp abstractions and straightforward lines of control.</p>",
                2: "<p><b>Chapter 2: Meaningful Names</b></p><p>Choosing meaningful names is the foundation of clean code. Names of variables, classes, and functions should reveal intent. If a name requires a comment to explain its purpose, then the name does not reveal intent.</p><p>For example, <code>int d; // elapsed time in days</code> is bad. Use <code>int elapsedTimeInDays;</code> instead. Choose names that are easy to pronounce and search.</p>"
            },
            reviews: [
                { user: "Code_Architect", stars: 5, comment: "Essential principles for professional software engineers. Clean code is a habit." }
            ]
        },
        {
            id: 7,
            title: "Steve Jobs",
            author: "Walter Isaacson",
            subject: "Biography",
            pages: 656,
            year: 2011,
            rating: 4.6,
            synopsis: "The exclusive, bestselling biography of Apple's co-founder Steve Jobs, chronicling his roller-coaster life, intense personality, and creative drive that revolutionized six industries.",
            chapters: {
                1: "<p><b>Chapter 1: Childhood in Silicon Valley</b></p><p>Steve Jobs was born in San Francisco in 1955 to Joanne Schieble and Abdulfattah Jandali. Adopted by Paul and Clara Jobs, he grew up in Mountain View, California, in the heart of what would soon become Silicon Valley. His father Paul, a machinist, taught him the value of craftsmanship, telling him that the back of a cabinet should be built as beautifully as the front, even if no one sees it.</p><p>This obsession with invisible quality and elegant design became the guiding principle of Jobs' entire life and product career.</p>",
                2: "<p><b>Chapter 2: The Garage and Apple I</b></p><p>The birth of Apple Computer happened in the Jobs family garage on Crist Drive. Working alongside the brilliant engineer Steve Wozniak, Jobs envisioned personal computers that were user-friendly and aesthetically beautiful. In 1976, they sold their prized possessions to fund the Apple I, launching a revolution.</p>"
            },
            reviews: [
                { user: "Tech_Historian", stars: 4, comment: "Fascinating look into the mind of a complex genius." }
            ]
        },
        {
            id: 8,
            title: "Einstein: His Life and Universe",
            author: "Walter Isaacson",
            subject: "Biography",
            pages: 704,
            year: 2007,
            rating: 4.7,
            synopsis: "An outstanding biography exploring the scientific imagination, rebellious nature, and personal life of Albert Einstein, the physicist who reshaped our understanding of space, time, and gravity.",
            chapters: {
                1: "<p><b>Chapter 1: The Curious Child</b></p><p>Albert Einstein was born in Ulm, Germany, in 1879. As a child, he was slow to talk, causing concern for his parents. However, he possessed an intense curiosity about the natural world. At age five, his father showed him a pocket compass, and the boy was filled with wonder that an invisible force could guide the needle through empty space.</p><p>This early experience ignited his lifelong quest to understand the hidden laws of the cosmos.</p>",
                2: "<p><b>Chapter 2: The Miracle Year (1905)</b></p><p>In 1905, while working as a third-class patent clerk in Bern, Einstein published four groundbreaking papers in the Annalen der Physik. These papers explained the photoelectric effect, proved the existence of atoms, formulated the Special Theory of Relativity, and established the mass-energy equivalence: E = mc².</p>"
            },
            reviews: [
                { user: "Physics_Student", stars: 5, comment: "Beautifully written. Shows the human side of the greatest mind of the 20th century." }
            ]
        }
    ];

    // --- State Variables ---
    let activeBook = null;
    let selectedRating = 0;
    let bookmarksList = JSON.parse(localStorage.getItem('biblio_bookmarks')) || [];

    // --- DOM Elements ---
    const catalogList = document.getElementById('catalog-list');
    const searchInput = document.getElementById('kiosk-search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const favoritesList = document.getElementById('favorites-list');
    
    // Details Panel Elements
    const noSelectionMsg = document.getElementById('no-selection-msg');
    const bookInfoBody = document.getElementById('book-info-body');
    const detailsCoverMock = document.getElementById('details-cover-mock');
    const coverText = document.getElementById('cover-text');
    const detailsTitle = document.getElementById('details-title');
    const detailsAuthor = document.getElementById('details-author');
    const detailsGenre = document.getElementById('details-genre');
    const detailsPages = document.getElementById('details-pages');
    const detailsYear = document.getElementById('details-year');
    const detailsRating = document.getElementById('details-rating');
    const detailsSynopsis = document.getElementById('details-synopsis');
    const bookmarkBtn = document.getElementById('bookmark-btn');

    // E-Reader Elements
    const chapterSelector = document.getElementById('chapter-selector');
    const readerPane = document.getElementById('reader-pane');

    // Reviews Elements
    const starPicker = document.getElementById('star-picker');
    const reviewCommentInput = document.getElementById('review-comment-input');
    const submitReviewBtn = document.getElementById('submit-review-btn');
    const reviewsList = document.getElementById('reviews-list');
    
    // Logging Console
    const consoleLogs = document.getElementById('console-logs');

    // --- Catalog Render Function ---
    function renderCatalog(subjectFilter = 'all', searchQuery = '') {
        catalogList.innerHTML = '';
        const queryNorm = searchQuery.trim().toLowerCase();
        
        const filtered = bookDatabase.filter(book => {
            const matchesSubject = (subjectFilter === 'all' || book.subject === subjectFilter);
            const matchesQuery = (
                book.title.toLowerCase().includes(queryNorm) ||
                book.author.toLowerCase().includes(queryNorm) ||
                book.subject.toLowerCase().includes(queryNorm) ||
                book.synopsis.toLowerCase().includes(queryNorm)
            );
            return matchesSubject && matchesQuery;
        });
        
        if (filtered.length === 0) {
            catalogList.innerHTML = `<div class="no-selection-msg"><p>No books match your query.</p></div>`;
            return;
        }
        
        filtered.forEach(book => {
            const itemEl = document.createElement('div');
            itemEl.className = 'catalog-item';
            if (activeBook && activeBook.id === book.id) {
                itemEl.classList.add('selected');
            }
            
            const spineClass = book.subject.replace('-', '').toLowerCase();
            const genreClass = book.subject.replace('-', '').toLowerCase();
            
            itemEl.innerHTML = `
                <div class="spine-bar ${spineClass}"></div>
                <div class="catalog-item-info">
                    <span class="catalog-item-title">${book.title}</span>
                    <span class="catalog-item-author">By ${book.author}</span>
                    <div class="catalog-item-meta">
                        <span class="star-rating">★ ${book.rating.toFixed(1)}</span>
                        <span class="genre-tag ${genreClass}">${book.subject}</span>
                    </div>
                </div>
            `;
            
            itemEl.addEventListener('click', () => {
                // Remove previous selection states
                document.querySelectorAll('.catalog-item').forEach(el => el.classList.remove('selected'));
                itemEl.classList.add('selected');
                
                // Set active book
                activeBook = book;
                accessBook(book);
            });
            
            catalogList.appendChild(itemEl);
        });
    }

    // --- Access & Render Book Viewport ---
    function accessBook(book) {
        // Toggle view visibility
        noSelectionMsg.classList.add('hide');
        bookInfoBody.classList.remove('hide');
        
        // Render Cover
        detailsCoverMock.className = 'book-cover-mock';
        const coverClass = book.subject.replace('-', '').toLowerCase();
        detailsCoverMock.classList.add(coverClass);
        coverText.textContent = book.title;
        
        // Details texts
        detailsTitle.textContent = book.title;
        detailsAuthor.textContent = book.author;
        detailsGenre.textContent = book.subject;
        detailsPages.textContent = book.pages;
        detailsYear.textContent = book.year;
        detailsRating.textContent = `★ ${book.rating.toFixed(1)}`;
        detailsSynopsis.textContent = book.synopsis;
        
        // Style subject badge
        detailsGenre.className = 'subject-badge';
        if (coverClass === 'scifi') detailsGenre.classList.add('badge-hum');
        else if (coverClass === 'classics') detailsGenre.classList.add('badge-ref');
        else if (coverClass === 'technology') detailsGenre.classList.add('badge-tech');
        else if (coverClass === 'biography') detailsGenre.classList.add('badge-sci');

        // Check bookmark state
        updateBookmarkButtonState();

        // Render e-Reader chapter list & text
        setupReader(book);

        // Render comments feed
        renderReviews(book);
        
        // Reset comment input state
        reviewCommentInput.value = '';
        resetStarPicker();
        
        logMessage(`[Archive] Retrieval successful: "${book.title}" checked out for digital reading.`, 'text-success');
    }

    // --- E-Reader Implementation ---
    function setupReader(book) {
        chapterSelector.innerHTML = '';
        
        // Fill chapters list
        Object.keys(book.chapters).forEach(num => {
            const opt = document.createElement('option');
            opt.value = num;
            opt.textContent = `Chapter ${num}`;
            chapterSelector.appendChild(opt);
        });
        
        // Render Chapter 1
        readerPane.innerHTML = book.chapters[1];
        
        // Chapter selector listener
        chapterSelector.onchange = () => {
            const chNum = chapterSelector.value;
            readerPane.innerHTML = book.chapters[chNum];
            readerPane.scrollTop = 0; // Scroll to top
            logMessage(`[Reader] Loaded Chapter ${chNum} of "${book.title}".`, 'text-cyan');
        };
    }

    // --- Community Reviews Implementation ---
    function renderReviews(book) {
        reviewsList.innerHTML = '';
        
        if (book.reviews.length === 0) {
            reviewsList.innerHTML = `<div class="empty-reviews-msg"><p>No reviews posted yet. Be the first to write a review!</p></div>`;
            return;
        }
        
        book.reviews.forEach(rev => {
            const revEl = document.createElement('div');
            revEl.className = 'review-item';
            
            let starsStr = "";
            for (let i = 0; i < 5; i++) {
                starsStr += i < rev.stars ? '★' : '☆';
            }
            
            revEl.innerHTML = `
                <div class="review-item-header">
                    <span class="review-user">@${rev.user}</span>
                    <span class="review-stars">${starsStr}</span>
                </div>
                <p class="review-comment">${rev.comment}</p>
            `;
            reviewsList.appendChild(revEl);
        });
    }

    // Star ratings picker hover & click actions
    const starPickerSpans = document.querySelectorAll('.star-pick');
    starPickerSpans.forEach(span => {
        span.addEventListener('click', () => {
            selectedRating = parseInt(span.dataset.rating);
            highlightStars(selectedRating);
        });
        span.addEventListener('mouseenter', () => {
            highlightStars(parseInt(span.dataset.rating), true);
        });
        span.addEventListener('mouseleave', () => {
            highlightStars(selectedRating);
        });
    });

    function highlightStars(rating, isHover = false) {
        starPickerSpans.forEach(span => {
            const r = parseInt(span.dataset.rating);
            span.classList.remove('active', 'hovered');
            if (r <= rating) {
                span.classList.add(isHover ? 'hovered' : 'active');
            }
        });
    }

    function resetStarPicker() {
        selectedRating = 0;
        highlightStars(0);
    }

    // Submit Review Handler
    submitReviewBtn.addEventListener('click', () => {
        if (!activeBook) return;
        
        const comment = reviewCommentInput.value.trim();
        if (selectedRating === 0) {
            logMessage(`[Error] Please select a star rating before submitting review.`, 'text-danger');
            return;
        }
        if (comment === '') {
            logMessage(`[Error] Review comment text cannot be blank.`, 'text-danger');
            return;
        }
        
        // Pushes to mock reviews database
        const newReview = {
            user: "Kiosk_Guest_" + Math.floor(100 + Math.random() * 900),
            stars: selectedRating,
            comment: comment
        };
        
        activeBook.reviews.unshift(newReview);
        
        // Recalculate average book rating
        const totalStars = activeBook.reviews.reduce((sum, r) => sum + r.stars, 0);
        activeBook.rating = totalStars / activeBook.reviews.length;
        
        // Refresh views
        detailsRating.textContent = `★ ${activeBook.rating.toFixed(1)}`;
        renderReviews(activeBook);
        renderCatalog(document.querySelector('.filter-btn.active').dataset.subject, searchInput.value);
        
        logMessage(`[Review] Feedback posted live! Rating: ${selectedRating} stars. Average updated to ★${activeBook.rating.toFixed(1)}.`, 'text-success');
        
        // Reset comment box
        reviewCommentInput.value = '';
        resetStarPicker();
    });

    // --- Saved Bookshelf Favorite Toggles ---
    bookmarkBtn.addEventListener('click', () => {
        if (!activeBook) return;
        
        const idx = bookmarksList.indexOf(activeBook.id);
        if (idx === -1) {
            bookmarksList.push(activeBook.id);
            logMessage(`[Bookshelf] Added "${activeBook.title}" to your Saved Bookshelf folder.`, 'text-purple');
        } else {
            bookmarksList.splice(idx, 1);
            logMessage(`[Bookshelf] Removed "${activeBook.title}" from Saved Bookshelf.`, 'text-muted');
        }
        
        localStorage.setItem('biblio_bookmarks', JSON.stringify(bookmarksList));
        updateBookmarkButtonState();
        renderFavorites();
    });

    function updateBookmarkButtonState() {
        if (!activeBook) return;
        const isBookmarked = bookmarksList.includes(activeBook.id);
        if (isBookmarked) {
            bookmarkBtn.classList.add('active');
            bookmarkBtn.querySelector('span').textContent = 'Saved to Bookshelf';
        } else {
            bookmarkBtn.classList.remove('active');
            bookmarkBtn.querySelector('span').textContent = 'Bookmark to Bookshelf';
        }
    }

    function renderFavorites() {
        favoritesList.innerHTML = '';
        
        const favBooks = bookDatabase.filter(b => bookmarksList.includes(b.id));
        
        if (favBooks.length === 0) {
            favoritesList.innerHTML = `<div class="empty-bookshelf-msg"><p>No bookmarked books yet.</p></div>`;
            return;
        }
        
        favBooks.forEach(book => {
            const favEl = document.createElement('div');
            favEl.className = 'favorites-item';
            
            favEl.innerHTML = `
                <span class="fav-title" title="${book.title}">${book.title}</span>
                <button class="remove-fav-btn" title="Remove from favorites">
                    <i data-lucide="trash-2"></i>
                </button>
            `;
            
            // Clicking title opens the book details
            favEl.querySelector('.fav-title').addEventListener('click', () => {
                activeBook = book;
                renderCatalog('all', '');
                searchInput.value = '';
                accessBook(book);
            });
            
            // Delete favorite click
            favEl.querySelector('.remove-fav-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                bookmarksList = bookmarksList.filter(id => id !== book.id);
                localStorage.setItem('biblio_bookmarks', JSON.stringify(bookmarksList));
                updateBookmarkButtonState();
                renderFavorites();
                logMessage(`[Bookshelf] Removed "${book.title}" from Saved Bookshelf.`, 'text-muted');
            });
            
            favoritesList.appendChild(favEl);
        });
        
        lucide.createIcons();
    }

    // --- Search UI filters ---
    searchInput.addEventListener('input', () => {
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        const activeGenre = activeFilterBtn ? activeFilterBtn.dataset.subject : 'all';
        renderCatalog(activeGenre, searchInput.value);
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCatalog(btn.dataset.subject, searchInput.value);
        });
    });

    // --- Boot Initializer ---
    renderCatalog();
    renderFavorites();
    lucide.createIcons();
    
    logMessage(`[Kiosk] Biblio-Search system initialized. Ready to browse the library catalogue.`, 'text-success');
});
