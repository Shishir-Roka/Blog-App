<!DOCTYPE html>

<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Gym Unity — Blog App (README)</title>
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; line-height:1.6; color:#0f172a; padding:24px; background:#f8fafc; }
    h1,h2,h3 { color:#0b5cff; margin-top:1rem; }
    pre { background:#0b1220; color:#e6eef8; padding:12px; border-radius:8px; overflow:auto; }
    code { background:#eff6ff; padding:2px 6px; border-radius:6px; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", monospace; }
    .section { margin-bottom:18px; }
    .badge { display:inline-block; background:#e6f0ff; color:#0b5cff; padding:6px 10px; border-radius:999px; font-weight:600; margin-right:8px; }
    ul { margin-left:1rem; }
    .note { background:#fff7ed; border-left:4px solid #fb923c; padding:10px; border-radius:6px; }
  </style>
</head>
<body>
  <h1>Gym Unity — Blog App</h1>
  <p><span class="badge">React</span><span class="badge">Vite</span><span class="badge">Tailwind</span><span class="badge">Appwrite</span></p>

  <div class="section">
    <h2>Project Summary</h2>
    <p>
      Gym Unity Blog App is a small full-stack blog platform built for a gym/fitness project.
      Users can sign up, sign in, create posts (with rich content and images), edit/delete their posts,
      and publish them as <code>active</code> or keep them <code>inactive</code> (draft/private).
      Inactive posts are visible only to the author. The app uses Appwrite for Auth, Database and Storage,
      React (Vite) + Tailwind on the frontend, and a lightweight service layer for Appwrite operations.
    </p>
  </div>

  <div class="section">
    <h2>Highlights / Features</h2>
    <ul>
      <li>User authentication (signup / login) via Appwrite.</li>
      <li>Create, Read, Update, Delete (CRUD) posts with images and rich HTML content (RTE).</li>
      <li>Use the post <strong>slug</strong> as the Appwrite document id (pretty URLs like <code>/post/gym-unity-test</code>).</li>
      <li>Draft/privacy: posts with <code>status = "inactive"</code> are only shown to the post author.</li>
      <li>Image upload to Appwrite Storage and client-side preview using <code>getFileView</code> (avoid transformation endpoints).</li>
      <li>Responsive UI built with Tailwind CSS; modern UX patterns and accessible controls.</li>
    </ul>
  </div>

  <div class="section">
    <h2>Tech Stack</h2>
    <ul>
      <li>Frontend: <strong>React</strong> (Vite), React Router DOM</li>
      <li>Styling: <strong>Tailwind CSS</strong></li>
      <li>Forms: <strong>react-hook-form</strong> (RTE integration for post content)</li>
      <li>State: React hooks (and optionally Redux slice for auth)</li>
      <li>Backend / Services: <strong>Appwrite</strong> (Auth / Databases / Storage)</li>
    </ul>
  </div>

  <div class="section">
    <h2>Repository structure (typical)</h2>
    <pre><code>
src/
├─ appwrite/                # Appwrite wrapper (service, auth)
│  ├─ configuration.js      # Service class: createPost, getPosts, getPost, uploadFile, getFileView
│  └─ auth.js               # AuthService (createAccount, login, getCurrentUser, logout)
├─ components/
│  ├─ PostForm.jsx
│  ├─ PostCard.jsx
│  ├─ LogoutBtn.jsx
│  └─ AuthLayout.jsx
├─ pages/
│  ├─ Home.jsx
│  ├─ AllPost.jsx
│  ├─ Post.jsx
│  ├─ AddPost.jsx
│  └─ EditPost.jsx
├─ store/
│  ├─ authSlice.js
│  └─ store.js
├─ App.jsx
└─ main.jsx
    </code></pre>
  </div>

  <div class="section">
    <h2>Quick start — local development</h2>
    <ol>
      <li>Clone the repo: <code>git clone &lt;your-repo-url&gt;</code></li>
      <li>Install dependencies: <pre><code>npm install</code></pre></li>
      <li>Set environment variables (see <strong>Environment</strong> below).</li>
      <li>Run dev server: <pre><code>npm run dev</code></pre></li>
      <li>Open <code>http://localhost:5173</code> (or the port Vite shows).</li>
    </ol>
  </div>

  <div class="section">
    <h2>Environment variables</h2>
    <p>Place these in a <code>.env</code> or <code>.env.local</code> file (Vite uses <code>VITE_</code> prefix):</p>
    <pre><code>
VITE_APPWRITE_ENDPOINT=https://[YOUR_APPWRITE_ENDPOINT]
VITE_APPWRITE_PROJECT_ID=[YOUR_PROJECT_ID]
VITE_APPWRITE_DATABASE_ID=[YOUR_DATABASE_ID]
VITE_APPWRITE_COLLECTION_ID=[YOUR_COLLECTION_ID]
VITE_APPWRITE_BUCKET_ID=[YOUR_BUCKET_ID]
    </code></pre>
    <p class="note">Make sure the bucket ID matches the bucket you upload images into — otherwise preview/download calls will fail.</p>
  </div>

  <div class="section">
    <h2>Important implementation notes & gotchas</h2>
    <ul>
      <li><strong>Slug as document id:</strong> posts are created with the slug passed to <code>createDocument(..., slug, {...})</code>. This yields friendly URLs (e.g. <code>/post/gym-unity-test</code>) but note that changing a slug requires creating a new document or migrating the ID because document id is immutable.</li>
      <li><strong>Content length:</strong> Appwrite string attributes default to a 255-character limit. Use a larger string/text attribute for <code>content</code> (HTML). If you get an error like <code>Attribute "content" has invalid type</code>, update the collection schema to accept longer text.</li>
      <li><strong>Image previews:</strong> some Appwrite plans block image transformations. Use <code>getFileView(bucketId, fileId)</code> (not <code>getFilePreview</code>) to get a direct image URL that works on free/self-hosted plans.</li>
      <li><strong>Inactive posts visibility:</strong> the front-end filters posts so that posts with <code>status === "inactive"</code> are only rendered when the current user is the author (compare saved <code>userId</code> with current user <code>$id</code>).</li>
      <li><strong>Auth user shape:</strong> store and pass the full Appwrite user object into your auth state (e.g. <code>userData.$id</code>) — this avoids mismatch bugs when checking authorship.</li>
    </ul>
  </div>

  <div class="section">
    <h2>APIs / Service methods (examples)</h2>
    <p>The project includes a small service wrapper (example method signatures):</p>
    <pre><code>
// create post (slug used as document id)
service.createPost({ title, slug, content, featureImage, status, userId })

// update post by id (slug OR id depending on your design)
service.updatePost(slugOrId, { title, content, featureImage, status })

// get single post
service.getPost(slugOrId) // uses getDocument when slug is document id

// list posts
service.getPosts(\[ Query.equal("status", "active") ]) // returns { documents: \[...] }

// upload file
service.uploadFile(file) // returns uploaded file object with \$id

// get a direct file URL for <img>
service.getFileURL(fileId) // uses getFileView(...) internally </code></pre>

  </div>

  <div class="section">
    <h2>How drafts (inactive) are handled</h2>
    <p>
      When rendering the All Posts page the front-end filters posts like this:
    </p>
    <pre><code>
visiblePosts = posts.filter(p => 
  p.status === 'active' || (p.status === 'inactive' && p.userId === currentUser.$id)
)
    </code></pre>
    <p>This ensures inactive posts are visible only to their author on list pages. Individual post routes should also check this server-side (or at least redirect if the post shouldn't be visible).</p>
  </div>

  <div class="section">
    <h2>Troubleshooting</h2>
    <ul>
      <li><strong>Images show JSON error about transformations:</strong> switch to <code>getFileView</code> instead of <code>getFilePreview</code>.</li>
      <li><strong>Post content rejected by Appwrite:</strong> increase the attribute length or use a text type for <code>content</code>.</li>
      <li><strong>Routes show undefined param:</strong> ensure route param names match the <code>useParams()</code> destructure (use <code>/post/:slug</code> vs <code>/post/:id</code> consistently).</li>
      <li><strong>Auth user is null on refresh:</strong> call <code>authService.getCurrentUser()</code> on app load and dispatch a Redux action to restore the session.</li>
    </ul>
  </div>

  <div class="section">
    <h2>Deployment</h2>
    <ol>
      <li>Set environment variables on your host (Vercel/Netlify/Cloud provider).</li>
      <li>Build: <pre><code>npm run build</code></pre></li>
      <li>Serve the <code>dist</code> folder with your hosting provider.</li>
      <li>Make sure Appwrite endpoint and project ID are reachable from the deployed site.</li>
    </ol>
  </div>

  <div class="section">
    <h2>Contributing</h2>
    <p>PRs welcome — fix bugs, add tests, improve styling or accessibility. Keep code style consistent (Tailwind utility classes, functional React components).</p>
  </div>

  <div class="section">
    <h2>License & Contact</h2>
    <p>Choose an open-source license you prefer (MIT recommended for small projects). For questions or help, open an issue in the repo or contact the maintainer.</p>
  </div>

  <footer style="margin-top:20px;color:#475569;">
    <small>Generated README for <strong>Gym Unity — Blog App</strong>. Update config values and collection schema in Appwrite console before running.</small>
  </footer>
</body>
</html>
