<h1>📝 Blog App</h1>

<p>
The <strong>Blog App</strong> is a full-stack web application that allows users to create, read, update, and delete blog posts.  
It is built with <strong>React</strong> on the frontend and <strong>Appwrite</strong> as the backend service for database, storage, and authentication.  
The project demonstrates a clean and scalable architecture using component-based development and service abstraction for API calls.
</p>

<h2>✨ Features</h2>
<ul>
  <li>User authentication (sign up, login, logout)</li>
  <li>Create, edit, and delete blog posts</li>
  <li>Upload and display featured images for posts</li>
  <li>Responsive UI with Tailwind CSS</li>
  <li>Dynamic routing for individual blog post pages</li>
  <li>Author attribution for posts</li>
  <li>SEO-friendly URLs using slugs</li>
</ul>

<h2>🛠️ Technologies Used</h2>
<ul>
  <li><strong>Frontend:</strong> React, React Router, Tailwind CSS</li>
  <li><strong>Backend:</strong> Appwrite (Database, Storage, Authentication)</li>
  <li><strong>Routing:</strong> React Router DOM</li>
  <li><strong>State Management:</strong> React hooks and context</li>
  <li><strong>Deployment:</strong> Vercel / Netlify (frontend), Appwrite Cloud (backend)</li>
</ul>

<h2>📂 Repository Structure (Typical)</h2>
<pre>
blog-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── PostCard.jsx
│   │   ├── PostForm.jsx
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── PostDetail.jsx
│   │   └── CreatePost.jsx
│   ├── appwrite/
│   │   ├── config.js
│   │   └── services.js
│   ├── store/
│   │   └── store.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
├── README.md
└── tailwind.config.js
</pre>
