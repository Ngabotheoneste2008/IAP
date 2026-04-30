// Videos Page - HTML, CSS and JavaScript with CRUD Operations
const videosPage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Videos</title>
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

        .container {
            max-width: 1200px;
            margin: 20px auto;
            padding: 0 20px;
        }

        .crud-section {
            background: white;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
            padding: 30px;
            margin-bottom: 30px;
        }

        .section-title {
            color: #667eea;
            font-size: 1.8em;
            margin-bottom: 25px;
            border-bottom: 3px solid #667eea;
            padding-bottom: 10px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            color: #333;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 5px;
            font-family: Arial, sans-serif;
            font-size: 1em;
            transition: border-color 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
        }

        .form-group textarea {
            resize: vertical;
            min-height: 80px;
        }

        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }

        button {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 5px;
            font-size: 1em;
            cursor: pointer;
            font-weight: 600;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
        }

        button:active {
            transform: translateY(0);
        }

        .btn-secondary {
            background: #999;
            margin-right: 10px;
        }

        .btn-secondary:hover {
            background: #666;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        .btn-delete {
            background: #dc3545;
            padding: 8px 15px;
            font-size: 0.9em;
        }

        .btn-delete:hover {
            background: #c82333;
        }

        .btn-edit {
            background: #17a2b8;
            padding: 8px 15px;
            font-size: 0.9em;
            margin-right: 10px;
        }

        .btn-edit:hover {
            background: #138496;
        }

        .videos-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 25px;
            margin-top: 30px;
        }

        .video-card {
            background: white;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .video-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .video-thumbnail {
            width: 100%;
            height: 180px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3em;
            position: relative;
        }

        .video-play-btn {
            position: absolute;
            width: 60px;
            height: 60px;
            background: rgba(255, 255, 255, 0.9);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #667eea;
            font-size: 1.5em;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .video-play-btn:hover {
            background: white;
            transform: scale(1.1);
        }

        .video-info {
            padding: 20px;
        }

        .video-info h3 {
            color: #333;
            font-size: 1.2em;
            margin-bottom: 8px;
            word-break: break-word;
        }

        .video-info p {
            color: #666;
            font-size: 0.95em;
            margin-bottom: 10px;
            word-break: break-word;
            min-height: 40px;
        }

        .video-url {
            color: #667eea;
            font-size: 0.9em;
            word-break: break-all;
            margin-bottom: 15px;
            padding: 10px;
            background: #f5f5f5;
            border-radius: 5px;
        }

        .video-actions {
            display: flex;
            gap: 10px;
        }

        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            z-index: 2000;
            align-items: center;
            justify-content: center;
        }

        .modal.active {
            display: flex;
        }

        .modal-content {
            background: white;
            padding: 30px;
            border-radius: 10px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
        }

        .modal-header {
            font-size: 1.5em;
            color: #667eea;
            margin-bottom: 20px;
            font-weight: 700;
        }

        .close-modal {
            color: #999;
            cursor: pointer;
            font-size: 1.5em;
            float: right;
            font-weight: 700;
            transition: color 0.3s ease;
        }

        .close-modal:hover {
            color: #333;
        }

        .empty-state {
            text-align: center;
            padding: 40px 20px;
            color: #999;
        }

        .empty-state h3 {
            font-size: 1.5em;
            color: #666;
            margin-bottom: 10px;
        }

        .success-message {
            background: #d4edda;
            color: #155724;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
            display: none;
        }

        @media (max-width: 768px) {
            header h1 {
                font-size: 2em;
            }

            .form-row {
                grid-template-columns: 1fr;
            }

            .videos-grid {
                grid-template-columns: 1fr;
            }

            nav a {
                margin-right: 10px;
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

    <header>
        <h1>Video Library</h1>
        <p>Manage and watch your favorite videos</p>
    </header>

    <div class="container">
        <div class="crud-section">
            <div class="success-message" id="successMessage"></div>
            
            <h2 class="section-title">📹 Add New Video</h2>
            <form id="videoForm">
                <div class="form-row">
                    <div class="form-group">
                        <label for="videoTitle">Video Title *</label>
                        <input type="text" id="videoTitle" name="title" required placeholder="Enter video title">
                    </div>
                    <div class="form-group">
                        <label for="videoUrl">Video URL *</label>
                        <input type="url" id="videoUrl" name="url" required placeholder="https://example.com/video.mp4">
                    </div>
                </div>
                <div class="form-group">
                    <label for="videoDescription">Description</label>
                    <textarea id="videoDescription" name="description" placeholder="Enter video description"></textarea>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="videoCategory">Category</label>
                        <input type="text" id="videoCategory" name="category" placeholder="e.g., Educational, Entertainment">
                    </div>
                    <div class="form-group">
                        <label for="videoDuration">Duration (minutes)</label>
                        <input type="number" id="videoDuration" name="duration" placeholder="5" min="1">
                    </div>
                </div>
                <button type="submit">Add Video</button>
                <button type="reset" class="btn-secondary">Clear Form</button>
            </form>
        </div>

        <div class="crud-section">
            <h2 class="section-title">📽️ Video Gallery</h2>
            <div id="videosContainer" class="videos-grid">
                <div class="empty-state">
                    <h3>No videos yet</h3>
                    <p>Add your first video using the form above!</p>
                </div>
            </div>
        </div>
    </div>

    <div id="videoModal" class="modal">
        <div class="modal-content">
            <span class="close-modal" id="closeModal">&times;</span>
            <div id="modalBody"></div>
            <div style="margin-top: 20px;">
                <button type="button" class="btn-secondary" id="closeModalBtn">Close</button>
            </div>
        </div>
    </div>

    <script>
        let videos = JSON.parse(localStorage.getItem('videos')) || [
            {
                id: 1,
                title: 'Web Development Basics',
                url: 'https://www.w3schools.com/html/mov_bbb.mp4',
                description: 'Learn the fundamentals of web development',
                category: 'Educational',
                duration: 15,
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                title: 'JavaScript Tutorial',
                url: 'https://www.w3schools.com/html/mov_bbb.mp4',
                description: 'Complete JavaScript guide for beginners',
                category: 'Educational',
                duration: 20,
                createdAt: new Date().toISOString()
            }
        ];

        function saveVideos() {
            localStorage.setItem('videos', JSON.stringify(videos));
        }

        function showMessage(message) {
            const msg = document.getElementById('successMessage');
            msg.textContent = message;
            msg.style.display = 'block';
            setTimeout(() => {
                msg.style.display = 'none';
            }, 3000);
        }

        function renderVideos() {
            const container = document.getElementById('videosContainer');
            
            if (videos.length === 0) {
                container.innerHTML = '<div class="empty-state"><h3>No videos yet</h3><p>Add your first video using the form above!</p></div>';
                return;
            }

            container.innerHTML = videos.map(video => \`
                <div class="video-card" data-id="\${video.id}">
                    <div class="video-thumbnail">
                        🎬
                        <div class="video-play-btn" onclick="playVideo(\${video.id})" title="Play video">▶</div>
                    </div>
                    <div class="video-info">
                        <h3>\${video.title}</h3>
                        <p>\${video.description || 'No description'}</p>
                        <div class="video-url" title="Click to copy">📎 \${video.url.substring(0, 50)}...</div>
                        <div style="font-size: 0.9em; color: #999; margin-bottom: 15px;">
                            📁 \${video.category || 'Uncategorized'} | ⏱️ \${video.duration || '?'} min
                        </div>
                        <div class="video-actions">
                            <button class="btn-edit" onclick="editVideo(\${video.id})">✏️ Edit</button>
                            <button class="btn-delete" onclick="deleteVideo(\${video.id})">🗑️ Delete</button>
                        </div>
                    </div>
                </div>
            \`).join('');
        }

        function playVideo(id) {
            const video = videos.find(v => v.id === id);
            if (video) {
                const modal = document.getElementById('videoModal');
                const modalBody = document.getElementById('modalBody');
                modalBody.innerHTML = \`
                    <div class="modal-header">\${video.title}</div>
                    <video width="100%" height="400" controls style="border-radius: 5px;">
                        <source src="\${video.url}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                    <div style="margin-top: 15px;">
                        <p><strong>Description:</strong> \${video.description || 'N/A'}</p>
                        <p><strong>Category:</strong> \${video.category || 'N/A'}</p>
                        <p><strong>Duration:</strong> \${video.duration || '?'} minutes</p>
                    </div>
                \`;
                modal.classList.add('active');
            }
        }

        function editVideo(id) {
            const video = videos.find(v => v.id === id);
            if (video) {
                document.getElementById('videoTitle').value = video.title;
                document.getElementById('videoUrl').value = video.url;
                document.getElementById('videoDescription').value = video.description;
                document.getElementById('videoCategory').value = video.category;
                document.getElementById('videoDuration').value = video.duration;
                
                const form = document.getElementById('videoForm');
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Update Video';
                submitBtn.dataset.editId = id;
                
                window.scrollTo(0, 0);
            }
        }

        function deleteVideo(id) {
            if (confirm('Are you sure you want to delete this video?')) {
                videos = videos.filter(v => v.id !== id);
                saveVideos();
                renderVideos();
                showMessage('✅ Video deleted successfully!');
            }
        }

        document.getElementById('videoForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const form = e.target;
            const submitBtn = form.querySelector('button[type="submit"]');
            const editId = submitBtn.dataset.editId;

            const videoData = {
                title: document.getElementById('videoTitle').value,
                url: document.getElementById('videoUrl').value,
                description: document.getElementById('videoDescription').value,
                category: document.getElementById('videoCategory').value,
                duration: parseInt(document.getElementById('videoDuration').value) || 0
            };

            if (editId) {
                const video = videos.find(v => v.id == editId);
                if (video) {
                    Object.assign(video, videoData);
                    showMessage('✅ Video updated successfully!');
                    submitBtn.textContent = 'Add Video';
                    delete submitBtn.dataset.editId;
                }
            } else {
                const newVideo = {
                    id: Date.now(),
                    ...videoData,
                    createdAt: new Date().toISOString()
                };
                videos.unshift(newVideo);
                showMessage('✅ Video added successfully!');
            }

            saveVideos();
            renderVideos();
            form.reset();
        });

        document.getElementById('closeModal').addEventListener('click', () => {
            document.getElementById('videoModal').classList.remove('active');
        });

        document.getElementById('closeModalBtn').addEventListener('click', () => {
            document.getElementById('videoModal').classList.remove('active');
        });

        window.addEventListener('click', (e) => {
            const modal = document.getElementById('videoModal');
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });

        // Initial render
        renderVideos();
    </script>
</body>
</html>
`;

module.exports = videosPage;