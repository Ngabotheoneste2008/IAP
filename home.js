// Home Page - Enhanced with Professional News Features
const homePage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NewsHub - Breaking News & Latest Updates</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #f5f7fa;
        }

        header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .header-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.8em;
            font-weight: 700;
        }

        nav {
            display: flex;
            gap: 25px;
        }

        nav a {
            color: white;
            text-decoration: none;
            padding: 10px 15px;
            border-radius: 5px;
            transition: background 0.3s ease;
        }

        nav a:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .breaking-news {
            background: #dc3545;
            color: white;
            padding: 10px 20px;
            text-align: center;
            font-weight: 600;
            animation: slideIn 0.5s ease-out;
        }

        .breaking-news a {
            color: white;
            text-decoration: underline;
        }

        @keyframes slideIn {
            from { transform: translateY(-100%); }
            to { transform: translateY(0); }
        }

        .hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 80px 20px;
            text-align: center;
            position: relative;
        }

        .hero h1 {
            font-size: 3em;
            margin-bottom: 15px;
            font-weight: 700;
        }

        .hero p {
            font-size: 1.3em;
            margin-bottom: 30px;
            opacity: 0.95;
        }

        .search-section {
            max-width: 600px;
            margin: 0 auto 40px;
        }

        .search-box {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
        }

        .search-input {
            flex: 1;
            padding: 15px;
            border: none;
            border-radius: 25px;
            font-size: 1em;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .search-btn {
            padding: 15px 30px;
            background: white;
            color: #667eea;
            border: none;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.3s ease;
        }

        .search-btn:hover {
            transform: translateY(-2px);
        }

        .filter-buttons {
            display: flex;
            justify-content: center;
            gap: 10px;
            flex-wrap: wrap;
        }

        .filter-btn {
            padding: 8px 16px;
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            font-size: 0.9em;
            transition: background 0.3s ease;
        }

        .filter-btn:hover,
        .filter-btn.active {
            background: white;
            color: #667eea;
        }

        .cta-button {
            display: inline-block;
            background: white;
            color: #667eea;
            padding: 15px 40px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            font-size: 1.1em;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .cta-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        .featured-section {
            padding: 60px 20px;
            background: white;
            margin: 40px 0;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .section-title {
            text-align: center;
            font-size: 2.5em;
            color: #667eea;
            margin-bottom: 50px;
            font-weight: 700;
        }

        .featured-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }

        .featured-card {
            background: #f9f9f9;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }

        .featured-card:hover {
            transform: translateY(-5px);
        }

        .featured-image {
            width: 100%;
            height: 200px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3em;
        }

        .featured-content {
            padding: 20px;
        }

        .featured-category {
            display: inline-block;
            background: #667eea;
            color: white;
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.8em;
            margin-bottom: 10px;
        }

        .featured-content h3 {
            color: #333;
            font-size: 1.3em;
            margin-bottom: 10px;
            line-height: 1.4;
        }

        .featured-content p {
            color: #666;
            line-height: 1.6;
            font-size: 0.95em;
        }

        .news-section {
            padding: 80px 20px;
        }

        .news-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 25px;
            margin-top: 30px;
        }

        .news-card {
            background: white;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .news-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .news-image {
            width: 100%;
            height: 180px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3em;
        }

        .news-content {
            padding: 20px;
        }

        .news-category {
            display: inline-block;
            background: #667eea;
            color: white;
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 0.75em;
            margin-bottom: 8px;
        }

        .news-date {
            color: #999;
            font-size: 0.85em;
            margin-bottom: 8px;
        }

        .news-card h3 {
            color: #333;
            font-size: 1.2em;
            margin-bottom: 10px;
            line-height: 1.4;
        }

        .news-card p {
            color: #666;
            line-height: 1.6;
            font-size: 0.95em;
            margin-bottom: 15px;
        }

        .read-more {
            color: #667eea;
            text-decoration: none;
            font-weight: 600;
            transition: color 0.3s ease;
        }

        .read-more:hover {
            color: #764ba2;
        }

        .newsletter-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 60px 20px;
            text-align: center;
        }

        .newsletter-content {
            max-width: 600px;
            margin: 0 auto;
        }

        .newsletter-content h2 {
            font-size: 2em;
            margin-bottom: 15px;
        }

        .newsletter-content p {
            font-size: 1.1em;
            margin-bottom: 30px;
            opacity: 0.95;
        }

        .newsletter-form {
            display: flex;
            gap: 10px;
            max-width: 500px;
            margin: 0 auto;
        }

        .newsletter-input {
            flex: 1;
            padding: 15px;
            border: none;
            border-radius: 25px;
            font-size: 1em;
        }

        .newsletter-btn {
            padding: 15px 30px;
            background: white;
            color: #667eea;
            border: none;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.3s ease;
        }

        .newsletter-btn:hover {
            transform: translateY(-2px);
        }

        .stats {
            background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
            padding: 50px 20px;
            margin: 50px 0;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 30px;
        }

        .stat-card {
            text-align: center;
        }

        .stat-number {
            font-size: 2.5em;
            color: #667eea;
            font-weight: 700;
        }

        .stat-label {
            color: #666;
            font-size: 1em;
            margin-top: 10px;
        }

        footer {
            background: #333;
            color: white;
            padding: 30px 20px;
            text-align: center;
        }

        footer p {
            margin-bottom: 10px;
        }

        .footer-links {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-bottom: 20px;
        }

        .footer-links a {
            color: #ccc;
            text-decoration: none;
            transition: color 0.3s ease;
        }

        .footer-links a:hover {
            color: white;
        }

        @media (max-width: 768px) {
            .hero h1 {
                font-size: 2em;
            }

            .hero p {
                font-size: 1em;
            }

            .featured-news {
                grid-template-columns: 1fr;
            }

            .newsletter-form {
                flex-direction: column;
            }

            nav {
                gap: 10px;
            }

            nav a {
                padding: 8px 10px;
                font-size: 0.9em;
            }

            .filter-buttons {
                gap: 5px;
            }

            .filter-btn {
                padding: 6px 12px;
                font-size: 0.8em;
            }
        }
    </style>
</head>
<body>
    <div id="breakingNews" class="breaking-news">
        🚨 BREAKING: Major Tech Breakthrough Announced - Global Markets React
    </div>

    <header>
        <div class="header-content">
            <div class="logo">📰 NewsHub</div>
            <nav>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
                <a href="/videos">Videos</a>
            </nav>
        </div>
    </header>

    <section class="hero">
        <h1>Breaking News & Latest Updates</h1>
        <p>Stay informed with the most comprehensive news coverage</p>

        <div class="search-section">
            <div class="search-box">
                <input type="text" id="searchInput" class="search-input" placeholder="Search for news...">
                <button class="search-btn" onclick="searchNews()">Search</button>
            </div>
            <div class="filter-buttons">
                <button class="filter-btn active" onclick="filterNews('all')">All</button>
                <button class="filter-btn" onclick="filterNews('business')">Business</button>
                <button class="filter-btn" onclick="filterNews('technology')">Technology</button>
                <button class="filter-btn" onclick="filterNews('health')">Health</button>
                <button class="filter-btn" onclick="filterNews('sports')">Sports</button>
                <button class="filter-btn" onclick="filterNews('entertainment')">Entertainment</button>
            </div>
        </div>

        <a href="#news" class="cta-button">Browse Latest News</a>
    </section>

    <div class="container">
        <section class="featured-section">
            <h2 class="section-title">Featured Stories</h2>
            <div class="featured-grid">
                <div class="featured-card">
                    <div class="featured-image">💼</div>
                    <div class="featured-content">
                        <span class="featured-category">Business</span>
                        <h3>Global Markets Surge on Economic Recovery News</h3>
                        <p>Stock markets worldwide experienced significant gains following positive economic indicators and corporate earnings reports.</p>
                    </div>
                </div>

                <div class="featured-card">
                    <div class="featured-image">🚀</div>
                    <div class="featured-content">
                        <span class="featured-category">Technology</span>
                        <h3>Revolutionary AI Technology Transforms Healthcare</h3>
                        <p>New artificial intelligence systems are revolutionizing medical diagnostics and personalized treatment plans.</p>
                    </div>
                </div>

                <div class="featured-card">
                    <div class="featured-image">🌍</div>
                    <div class="featured-content">
                        <span class="featured-category">Environment</span>
                        <h3>Climate Summit Reaches Historic Agreement</h3>
                        <p>World leaders unite on ambitious climate goals to combat global warming and promote sustainable development.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="stats">
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-number">2.5M</div>
                    <div class="stat-label">Daily Readers</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">850+</div>
                    <div class="stat-label">News Articles</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">35</div>
                    <div class="stat-label">News Categories</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">24/7</div>
                    <div class="stat-label">Live Coverage</div>
                </div>
            </div>
        </section>

        <section class="news-section" id="news">
            <h2 class="section-title">Latest News</h2>

            <div id="newsGrid" class="news-grid">
                <article class="news-card" data-category="business">
                    <div class="news-image">💼</div>
                    <div class="news-content">
                        <span class="news-category">Business</span>
                        <div class="news-date">April 30, 2026</div>
                        <h3>Tech Giant Reports Record Quarterly Profits</h3>
                        <p>Major technology company announces unprecedented financial results, surpassing analyst expectations with innovative product launches.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="technology">
                    <div class="news-image">🚀</div>
                    <div class="news-content">
                        <span class="news-category">Technology</span>
                        <div class="news-date">April 29, 2026</div>
                        <h3>Breakthrough in Quantum Computing Achieved</h3>
                        <p>Scientists announce major advancement in quantum computing technology, promising faster processing and revolutionary applications.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="health">
                    <div class="news-image">🏥</div>
                    <div class="news-content">
                        <span class="news-category">Health</span>
                        <div class="news-date">April 28, 2026</div>
                        <h3>New Medical Treatment Shows Promising Results</h3>
                        <p>Clinical trials reveal significant improvements in patient outcomes with the latest medical breakthrough in disease treatment.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="sports">
                    <div class="news-image">⚽</div>
                    <div class="news-content">
                        <span class="news-category">Sports</span>
                        <div class="news-date">April 27, 2026</div>
                        <h3>Championship Final Sets New Attendance Record</h3>
                        <p>The highly anticipated championship match breaks all previous attendance records, showcasing the growing popularity of the sport.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="entertainment">
                    <div class="news-image">🎬</div>
                    <div class="news-content">
                        <span class="news-category">Entertainment</span>
                        <div class="news-date">April 26, 2026</div>
                        <h3>Blockbuster Movie Breaks Box Office Records</h3>
                        <p>The latest blockbuster film achieves unprecedented success, becoming the highest-grossing movie of the year so far.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="business">
                    <div class="news-image">📈</div>
                    <div class="news-content">
                        <span class="news-category">Business</span>
                        <div class="news-date">April 25, 2026</div>
                        <h3>Startup Ecosystem Flourishes with New Investments</h3>
                        <p>Venture capital investments reach record highs as innovative startups attract significant funding for groundbreaking projects.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="technology">
                    <div class="news-image">🤖</div>
                    <div class="news-content">
                        <span class="news-category">Technology</span>
                        <div class="news-date">April 24, 2026</div>
                        <h3>AI Ethics Guidelines Released by Global Coalition</h3>
                        <p>International organizations collaborate to establish comprehensive guidelines for responsible artificial intelligence development.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="health">
                    <div class="news-image">💊</div>
                    <div class="news-content">
                        <span class="news-category">Health</span>
                        <div class="news-date">April 23, 2026</div>
                        <h3>Medical Research Breakthrough in Cancer Treatment</h3>
                        <p>Scientists discover promising new approach to cancer treatment, offering hope for improved patient outcomes and survival rates.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="sports">
                    <div class="news-image">🏆</div>
                    <div class="news-content">
                        <span class="news-category">Sports</span>
                        <div class="news-date">April 22, 2026</div>
                        <h3>Athlete Sets New World Record in Competition</h3>
                        <p>Elite athlete achieves unprecedented performance, establishing a new benchmark in their sport and inspiring future generations.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>

                <article class="news-card" data-category="entertainment">
                    <div class="news-image">🎵</div>
                    <div class="news-content">
                        <span class="news-category">Entertainment</span>
                        <div class="news-date">April 21, 2026</div>
                        <h3>Music Festival Announces Star-Studded Lineup</h3>
                        <p>Annual music festival reveals impressive roster of international artists, promising an unforgettable experience for attendees.</p>
                        <a href="#" class="read-more">Read More →</a>
                    </div>
                </article>
            </div>
        </section>
    </div>

    <section class="newsletter-section">
        <div class="newsletter-content">
            <h2>Stay Updated</h2>
            <p>Get the latest news delivered directly to your inbox</p>
            <div class="newsletter-form">
                <input type="email" class="newsletter-input" placeholder="Enter your email address">
                <button class="newsletter-btn" onclick="subscribeNewsletter()">Subscribe</button>
            </div>
        </div>
    </section>

    <footer>
        <div class="footer-links">
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/videos">Videos</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
        </div>
        <p>&copy; 2026 NewsHub. All rights reserved.</p>
        <p>Your trusted source for breaking news and in-depth analysis.</p>
    </footer>

    <script>
        let currentFilter = 'all';

        function searchNews() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const newsCards = document.querySelectorAll('.news-card');

            newsCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const content = card.querySelector('p').textContent.toLowerCase();

                if (title.includes(searchTerm) || content.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        function filterNews(category) {
            currentFilter = category;
            const newsCards = document.querySelectorAll('.news-card');
            const filterButtons = document.querySelectorAll('.filter-btn');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            newsCards.forEach(card => {
                const cardCategory = card.dataset.category;

                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        function subscribeNewsletter() {
            const email = document.querySelector('.newsletter-input').value;
            if (email) {
                alert('Thank you for subscribing! You will receive our latest news updates.');
                document.querySelector('.newsletter-input').value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        }

        // Auto-hide breaking news after 10 seconds
        setTimeout(() => {
            const breakingNews = document.getElementById('breakingNews');
            if (breakingNews) {
                breakingNews.style.display = 'none';
            }
        }, 10000);

        // Add click handlers for search on Enter key
        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchNews();
            }
        });
    </script>
    <!-- Chat with Us Icon -->
    <div class="chat-icon" onclick="alert('Chat with us!')">💬</div>

</body>
</html>
`;

module.exports = homePage;