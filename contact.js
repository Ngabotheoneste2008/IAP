// Contact Us Page - HTML and CSS only (No JavaScript)
const contactPage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Us</title>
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

        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 40px;
            margin-bottom: 40px;
        }

        .contact-card {
            text-align: center;
            padding: 30px;
            background: #f9f9f9;
            border-radius: 10px;
            border-left: 5px solid #667eea;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .contact-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.15);
        }

        .contact-card h3 {
            color: #667eea;
            font-size: 1.3em;
            margin-bottom: 15px;
        }

        .contact-card p {
            color: #555;
            line-height: 1.8;
            font-size: 1em;
        }

        .contact-card a {
            color: #667eea;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
        }

        .contact-card a:hover {
            color: #764ba2;
            text-decoration: underline;
        }

        .hours-section {
            background: #f5f7fa;
            padding: 35px;
            border-radius: 10px;
            margin: 30px 0;
        }

        .hours-section h2 {
            color: #667eea;
            margin-bottom: 25px;
            font-size: 1.8em;
        }

        .hours-table {
            width: 100%;
            border-collapse: collapse;
        }

        .hours-table thead {
            background-color: #667eea;
            color: white;
        }

        .hours-table th,
        .hours-table td {
            padding: 15px 20px;
            text-align: left;
            border-bottom: 1px solid #e0e0e0;
        }

        .hours-table th {
            font-weight: 600;
        }

        .hours-table tbody tr:hover {
            background-color: #f0f0f0;
        }

        .hours-table tbody tr:last-child td {
            border-bottom: none;
        }

        .social-section {
            text-align: center;
            padding: 30px;
            background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
            border-radius: 10px;
            margin: 30px 0;
        }

        .social-section h2 {
            color: #667eea;
            margin-bottom: 20px;
            font-size: 1.5em;
        }

        .social-links {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
        }

        .social-links a {
            display: inline-block;
            width: 50px;
            height: 50px;
            background: #667eea;
            color: white;
            border-radius: 50%;
            text-decoration: none;
            line-height: 50px;
            font-weight: bold;
            font-size: 1.2em;
            transition: all 0.3s ease;
        }

        .social-links a:hover {
            background: #764ba2;
            transform: scale(1.15) translateY(-5px);
            box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
        }

        footer {
            background: #f5f5f5;
            padding: 25px;
            text-align: center;
            color: #666;
            border-top: 1px solid #ddd;
        }

        .divider {
            height: 2px;
            background: linear-gradient(90deg, transparent, #667eea, transparent);
            margin: 40px 0;
        }

        @media (max-width: 768px) {
            header h1 {
                font-size: 2em;
            }

            header p {
                font-size: 1em;
            }

            .content {
                padding: 30px 20px;
            }

            .contact-grid {
                gap: 20px;
            }

            .contact-card {
                padding: 20px;
            }

            .hours-section {
                padding: 20px;
            }

            .hours-section h2 {
                font-size: 1.4em;
            }

            .hours-table th,
            .hours-table td {
                padding: 10px 15px;
                font-size: 0.9em;
            }

            .social-links {
                gap: 15px;
            }

            .social-links a {
                width: 45px;
                height: 45px;
                line-height: 45px;
                font-size: 1em;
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
            <h1>Contact Us</h1>
            <p>We're here to help. Reach out to us anytime!</p>
        </header>

        <div class="content">
            <div class="contact-grid">
                <div class="contact-card">
                    <h3>📍 Address</h3>
                    <p>123 Main Street<br>New York, NY 10001<br>United States</p>
                </div>

                <div class="contact-card">
                    <h3>📞 Phone</h3>
                    <p><a href="tel:+11234567890">+1 (123) 456-7890</a><br><a href="tel:+11234567891">+1 (123) 456-7891</a></p>
                </div>

                <div class="contact-card">
                    <h3>📧 Email</h3>
                    <p><a href="mailto:info@example.com">info@example.com</a><br><a href="mailto:support@example.com">support@example.com</a></p>
                </div>
            </div>

            <div class="divider"></div>

            <div class="hours-section">
                <h2>Business Hours</h2>
                <table class="hours-table">
                    <thead>
                        <tr>
                            <th>Day</th>
                            <th>Hours</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Monday</td>
                            <td>9:00 AM - 6:00 PM</td>
                            <td style="color: #28a745; font-weight: bold;">Open</td>
                        </tr>
                        <tr>
                            <td>Tuesday</td>
                            <td>9:00 AM - 6:00 PM</td>
                            <td style="color: #28a745; font-weight: bold;">Open</td>
                        </tr>
                        <tr>
                            <td>Wednesday</td>
                            <td>9:00 AM - 6:00 PM</td>
                            <td style="color: #28a745; font-weight: bold;">Open</td>
                        </tr>
                        <tr>
                            <td>Thursday</td>
                            <td>9:00 AM - 6:00 PM</td>
                            <td style="color: #28a745; font-weight: bold;">Open</td>
                        </tr>
                        <tr>
                            <td>Friday</td>
                            <td>9:00 AM - 6:00 PM</td>
                            <td style="color: #28a745; font-weight: bold;">Open</td>
                        </tr>
                        <tr>
                            <td>Saturday</td>
                            <td>10:00 AM - 4:00 PM</td>
                            <td style="color: #28a745; font-weight: bold;">Open</td>
                        </tr>
                        <tr>
                            <td>Sunday</td>
                            <td>Closed</td>
                            <td style="color: #dc3545; font-weight: bold;">Closed</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="social-section">
                <h2>Follow Us</h2>
                <div class="social-links">
                    <a href="https://facebook.com/ngabo theoneste" target="_blank" title="Facebook">f</a>
                    <a href="https://twitter.com/example" target="_blank" title="Twitter">𝕏</a>
                    <a href="https://linkedin.com/company/example" target="_blank" title="LinkedIn">in</a>
                    <a href="https://instagram.com/theo14680" target="_blank" title="Instagram">📷</a>
                </div>
            </div>
        </div>

        <footer>
            <p>&copy; 2026 Example Company. All rights reserved.</p>
        </footer>
    </div>
</body>
</html>
`;

module.exports = contactPage;
