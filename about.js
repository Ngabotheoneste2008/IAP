// About Us Page - HTML and CSS only (No JavaScript)
const aboutPage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Us</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 0;
        }

        nav {
            background: #333;
            padding: 15px 20px;
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }

        nav a {
            color: white;
            text-decoration: none;
            margin-right: 25px;
            font-weight: 500;
            transition: color 0.3s ease;
            display: inline-block;
        }

        nav a:hover {
            color: #667eea;
        }

        nav a.home-btn {
            background: #667eea;
            padding: 8px 15px;
            border-radius: 5px;
            margin-right: 0;
        }

        nav a.home-btn:hover {
            background: #764ba2;
            color: white;
        }

        .container {
            max-width: 1000px;
            margin: 20px auto;
            background: white;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }

        header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 50px 20px;
            text-align: center;
        }

        header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
            font-weight: 700;
        }

        header p {
            font-size: 1.2em;
            opacity: 0.95;
        }

        .content {
            padding: 50px 40px;
        }

        .about-section {
            margin-bottom: 40px;
        }

        .about-section h2 {
            color: #667eea;
            font-size: 1.8em;
            margin-bottom: 20px;
            border-bottom: 3px solid #667eea;
            padding-bottom: 10px;
        }

        .about-section p {
            color: #555;
            line-height: 1.8;
            font-size: 1.05em;
            margin-bottom: 15px;
        }

        .divider {
            height: 2px;
            background: linear-gradient(90deg, transparent, #667eea, transparent);
            margin: 40px 0;
        }

        .mission-vision {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            margin: 30px 0;
        }

        .mission-card,
        .vision-card {
            background: #f5f7fa;
            padding: 30px;
            border-radius: 10px;
            border-left: 5px solid #667eea;
        }

        .mission-card h3,
        .vision-card h3 {
            color: #764ba2;
            font-size: 1.5em;
            margin-bottom: 15px;
        }

        .mission-card p,
        .vision-card p {
            color: #555;
            line-height: 1.7;
        }

        .values-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 25px;
            margin: 30px 0;
        }

        .value-card {
            background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
            padding: 25px;
            border-radius: 10px;
            border-top: 4px solid #667eea;
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .value-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(102, 126, 234, 0.15);
        }

        .value-card h4 {
            color: #667eea;
            font-size: 1.3em;
            margin-bottom: 12px;
        }

        .value-card p {
            color: #555;
            font-size: 0.95em;
            line-height: 1.6;
        }

        .team-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 25px;
            margin: 30px 0;
        }

        .team-member {
            background: #f5f5f5;
            border-radius: 10px;
            overflow: hidden;
            text-align: center;
            transition: transform 0.3s ease;
        }

        .team-member:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(102, 126, 234, 0.15);
        }

        .member-avatar {
            width: 100%;
            height: 200px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3em;
        }

        .member-info {
            padding: 20px;
        }

        .member-info h4 {
            color: #667eea;
            font-size: 1.2em;
            margin-bottom: 5px;
        }

        .member-info p {
            color: #999;
            font-size: 0.9em;
        }

        .timeline {
            position: relative;
            padding: 20px 0;
        }

        .timeline-item {
            margin-bottom: 30px;
            padding-left: 40px;
            position: relative;
        }

        .timeline-item:before {
            content: '';
            width: 20px;
            height: 20px;
            background: #667eea;
            border-radius: 50%;
            position: absolute;
            left: 0;
            top: 0;
            border: 3px solid white;
            box-shadow: 0 0 0 3px #667eea;
        }

        .timeline-item h4 {
            color: #667eea;
            font-size: 1.1em;
            margin-bottom: 5px;
        }

        .timeline-item p {
            color: #555;
            line-height: 1.6;
        }

        footer {
            background: #f5f5f5;
            padding: 25px;
            text-align: center;
            color: #666;
            border-top: 1px solid #ddd;
        }

        @media (max-width: 768px) {
            header h1 {
                font-size: 2em;
            }

            .content {
                padding: 30px 20px;
            }

            .mission-vision {
                grid-template-columns: 1fr;
            }

            .about-section h2 {
                font-size: 1.5em;
            }
        }
    </style>
</head>
<body>
    <nav>
        <a href="/" class="home-btn">🏠 Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/videos">Videos</a>
    </nav>
    <div class="container">
        <header>
            <h1>About Us</h1>
            <p>Discover our story, mission, and the people behind our success</p>
        </header>

        <div class="content">
            <div class="about-section">
                <h2>Our Story</h2>
                <p>Founded in 2020, our company was born from a passion to revolutionize the industry and provide exceptional solutions to our clients. What started as a small team of dedicated professionals has grown into a thriving organization committed to excellence and innovation.</p>
                <p>We believe that great things happen when talented people come together with a shared vision. Our journey has been marked by continuous growth, learning, and a commitment to delivering value to every stakeholder.</p>
            </div>

            <div class="divider"></div>

            <div class="mission-vision">
                <div class="mission-card">
                    <h3>🎯 Our Mission</h3>
                    <p>To deliver innovative, high-quality solutions that empower businesses and individuals to achieve their goals. We are committed to excellence, integrity, and customer satisfaction in everything we do.</p>
                </div>

                <div class="vision-card">
                    <h3>🌟 Our Vision</h3>
                    <p>To be a global leader in our industry, known for our innovative approach, exceptional team, and transformative solutions. We envision a future where our services positively impact millions of lives worldwide.</p>
                </div>
            </div>

            <div class="divider"></div>

            <div class="about-section">
                <h2>Our Core Values</h2>
                <div class="values-grid">
                    <div class="value-card">
                        <h4>Integrity</h4>
                        <p>We operate with honesty, transparency, and strong ethical principles in all our business dealings.</p>
                    </div>

                    <div class="value-card">
                        <h4>Innovation</h4>
                        <p>We continuously seek new ideas and creative solutions to stay ahead in a dynamic market.</p>
                    </div>

                    <div class="value-card">
                        <h4>Excellence</h4>
                        <p>We strive for the highest quality in every aspect of our work and customer service.</p>
                    </div>

                    <div class="value-card">
                        <h4>Collaboration</h4>
                        <p>We believe in teamwork and foster a culture of open communication and mutual respect.</p>
                    </div>

                    <div class="value-card">
                        <h4>Accountability</h4>
                        <p>We take responsibility for our actions and deliver on our commitments consistently.</p>
                    </div>

                    <div class="value-card">
                        <h4>Growth</h4>
                        <p>We invest in our people and continuously evolve to meet the changing needs of our clients.</p>
                    </div>
                </div>
            </div>

            <div class="divider"></div>

            <div class="about-section">
                <h2>Our Achievements</h2>
                <div class="timeline">
                    <div class="timeline-item">
                        <h4>2020 - Company Founded</h4>
                        <p>Our founders established the company with a vision to transform the industry with innovative solutions.</p>
                    </div>

                    <div class="timeline-item">
                        <h4>2021 - First Major Project</h4>
                        <p>Successfully completed our first major project, establishing our reputation for quality and reliability.</p>
                    </div>

                    <div class="timeline-item">
                        <h4>2022 - Team Expansion</h4>
                        <p>Grew our team to 50+ talented professionals and expanded our service offerings globally.</p>
                    </div>

                    <div class="timeline-item">
                        <h4>2023 - Industry Recognition</h4>
                        <p>Received multiple awards for innovation, customer service, and corporate excellence.</p>
                    </div>

                    <div class="timeline-item">
                        <h4>2024 - Market Leadership</h4>
                        <p>Established ourselves as a market leader with clients across 25+ countries worldwide.</p>
                    </div>

                    <div class="timeline-item">
                        <h4>2026 - Continued Growth</h4>
                        <p>Continuing to innovate and expand our solutions to serve a global audience with excellence.</p>
                    </div>
                </div>
            </div>

            <div class="divider"></div>

            <div class="about-section">
                <h2>Meet Our Leadership Team</h2>
                <div class="team-grid">
                    <div class="team-member">
                        <div class="member-avatar">👨‍💼</div>
                        <div class="member-info">
                            <h4>John Smith</h4>
                            <p>Chief Executive Officer</p>
                        </div>
                    </div>

                    <div class="team-member">
                        <div class="member-avatar">👩‍💼</div>
                        <div class="member-info">
                            <h4>Sarah Johnson</h4>
                            <p>Chief Technology Officer</p>
                        </div>
                    </div>

                    <div class="team-member">
                        <div class="member-avatar">👨‍💼</div>
                        <div class="member-info">
                            <h4>Michael Chen</h4>
                            <p>Head of Operations</p>
                        </div>
                    </div>

                    <div class="team-member">
                        <div class="member-avatar">👩‍💼</div>
                        <div class="member-info">
                            <h4>Emily Davis</h4>
                            <p>Director of Marketing</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="divider"></div>

            <div class="about-section">
                <h2>Why Choose Us?</h2>
                <p><strong>Expertise:</strong> Our team brings years of combined experience and deep industry knowledge to every project.</p>
                <p><strong>Customer Focus:</strong> We prioritize understanding and meeting the unique needs of each client.</p>
                <p><strong>Innovation:</strong> We invest heavily in research and development to stay at the forefront of technology.</p>
                <p><strong>Quality Assurance:</strong> We maintain rigorous quality standards throughout all our processes.</p>
                <p><strong>24/7 Support:</strong> Our dedicated support team is always available to assist our clients.</p>
            </div>
        </div>

        <footer>
            <p>&copy; 2026 Example Company. All rights reserved.</p>
        </footer>
    </div>
</body>
</html>
`;

module.exports = aboutPage;