# Usage Examples

## 🎯 Common Workflows

---

## 1. User Registration & Login

### Register New User
**Frontend:**
```javascript
// In modal on home page
const formData = {
  name: "John Doe",
  email: "john@example.com",
  password: "password123"
};

await authManager.register(formData.name, formData.email, formData.password);
// Returns: { success: true, token: "...", user: {...} }
```

**API:**
```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true
  }
}
```

### Login Existing User
```javascript
// In login modal
const response = await authManager.login("john@example.com", "password123");

// Token automatically stored in localStorage
// API client automatically includes token in requests
```

---

## 2. Creating & Managing Posts

### Create a New Post
**Frontend:**
```javascript
// From create.html form
const postData = {
  title: "Getting Started with Node.js",
  description: "A beginner's guide",
  content: "Node.js is a powerful JavaScript runtime...",
  tags: ["nodejs", "javascript", "tutorial"],
  published: true
};

const response = await postManager.createPost(postData);
// Response includes: post object with _id, author, timestamps
```

**API:**
```bash
POST http://localhost:3000/api/posts
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "Getting Started with Node.js",
  "description": "A beginner's guide",
  "content": "Node.js is a powerful JavaScript runtime...",
  "tags": ["nodejs", "javascript", "tutorial"],
  "published": true
}
```

### Fetch All Posts with Pagination
```javascript
// Load posts page 1, 10 per page
const response = await postManager.loadPosts(1);
// Returns: { success: true, page: 1, limit: 10, pages: 5, total: 48, posts: [...] }
```

**API:**
```bash
GET http://localhost:3000/api/posts?page=1&limit=10&search=nodejs&tags=javascript
```

### Update Post
```javascript
// Edit existing post
const updates = {
  title: "Updated Title",
  published: true
};

await postManager.updatePost(postId, updates);
```

### Delete Post
```javascript
// Delete with confirmation
if (confirm("Delete this post?")) {
  await postManager.deletePost(postId);
  await postManager.loadPosts(1);
  renderPosts();
}
```

---

## 3. User Interactions

### Like a Post
```javascript
// User clicks heart icon
const response = await postManager.likePost(postId);
// Returns: { success: true, liked: true, likes: 15 }
```

### Add Comment to Post
```javascript
// User submits comment form
const comment = "Great article! Very helpful.";
const response = await postManager.addComment(postId, comment);
// Returns: { success: true, comments: [...] }
```

### View User Profile
```javascript
// Navigate to user profile
const userId = "507f1f77bcf86cd799439011";
const user = await api.getUserById(userId);
// Returns: { _id, name, email, profile, createdAt }
```

---

## 4. Search & Filter

### Search Posts
```javascript
// Search for posts containing "javascript"
const response = await api.getPosts(1, 10, { 
  search: "javascript" 
});
```

**API:**
```bash
GET http://localhost:3000/api/posts?page=1&limit=10&search=javascript
```

### Filter by Tags
```javascript
// Get posts with specific tags
const response = await api.getPosts(1, 10, { 
  tags: "nodejs,express,api" 
});
```

**API:**
```bash
GET http://localhost:3000/api/posts?page=1&limit=10&tags=nodejs,express,api
```

### Search Users
```javascript
// Find users by name or email
const results = await api.searchUsers("john");
// Returns: { success: true, users: [...] }
```

---

## 5. Admin Operations

### Update User Role (Admin Only)
**API:**
```bash
PUT http://localhost:3000/api/users/507f1f77bcf86cd799439011
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "role": "admin",
  "isActive": true
}
```

### Get All Users (Admin Only)
```bash
GET http://localhost:3000/api/users?page=1&limit=20
Authorization: Bearer <admin_token>
```

### Deactivate User Account
```bash
PUT http://localhost:3000/api/users/507f1f77bcf86cd799439011/deactivate
Authorization: Bearer <admin_token>
```

---

## 6. Authentication Workflow

### Session Flow
```javascript
// 1. Page loads
document.addEventListener('DOMContentLoaded', () => {
  authManager.checkAuth(); // Verify stored token
});

// 2. AuthManager checks token
authManager.subscribe((state) => {
  if (state.isAuthenticated) {
    // Show authenticated UI
    showCreatePostButton();
    showProfileLink();
  } else {
    // Show login prompt
    showLoginButton();
  }
});

// 3. User performs action
async function createPost() {
  if (!authManager.isAuthenticated) {
    showLoginModal();
    return;
  }
  // Create post...
}

// 4. Logout
async function logoutUser() {
  await authManager.logout();
  // Token cleared, UI updated
}
```

---

## 7. Client-Side Data Management

### Update User Profile
```javascript
// In profile.html
async function updateProfile(name, bio, phone) {
  try {
    const response = await authManager.updateProfile(name, {
      bio: bio,
      phone: phone
    });
    
    // Update local state
    authManager.notify(); // Triggers UI update
    utils.toast('Profile updated!', 'success');
  } catch (error) {
    utils.toast(error.message, 'error');
  }
}
```

### Change Password
```javascript
async function changePassword(oldPass, newPass) {
  try {
    await authManager.changePassword(oldPass, newPass);
    utils.toast('Password changed!', 'success');
  } catch (error) {
    utils.toast('Old password incorrect', 'error');
  }
}
```

---

## 8. Error Handling Examples

### Graceful Error Display
```javascript
try {
  await postManager.createPost(postData);
} catch (error) {
  // Error automatically displayed as toast
  // Network error? "Failed to fetch..."
  // Validation error? "Title is required"
  // Auth error? "Not authorized..."
  console.error(error);
}
```

### Manual Error Handling
```javascript
async function loadData() {
  try {
    const data = await api.getPosts(1, 10);
    renderPosts(data.posts);
  } catch (error) {
    if (error.message.includes('401')) {
      // Unauthorized - require login
      showLoginModal();
    } else if (error.message.includes('404')) {
      // Not found
      utils.toast('No posts found', 'info');
    } else {
      // Generic error
      utils.toast('Failed to load posts', 'error');
    }
  }
}
```

---

## 9. Form Validation Example

### Client-Side (Before API)
```javascript
async function handleCreatePost(e) {
  e.preventDefault();
  
  const title = utils.val(utils.id('title')).trim();
  const content = utils.val(utils.id('content')).trim();
  
  // Validate
  if (!title || title.length < 3) {
    utils.toast('Title must be at least 3 characters', 'error');
    return;
  }
  
  if (!content || content.length < 10) {
    utils.toast('Content must be at least 10 characters', 'error');
    return;
  }
  
  // Send to API (server validates again)
  await postManager.createPost({ title, content });
}
```

---

## 10. Real-World Use Cases

### Use Case: Blog Platform

**User Flow:**
```
1. New user registers
   → Account created in MongoDB
   → JWT token returned
   
2. User creates post
   → POST /api/posts
   → Post stored with author ID
   → Redirected to homepage
   
3. Other users discover post
   → GET /api/posts?page=1 (with search)
   → View count incremented
   → Can like and comment
   
4. Author manages content
   → GET /api/posts/user/:userId
   → PUT /api/posts/:id to update
   → DELETE /api/posts/:id to remove
   
5. Admin manages platform
   → GET /api/users (all users)
   → PUT /api/users/:id (deactivate)
   → DELETE /api/users/:id (remove)
```

### Use Case: Content Moderation
```javascript
// Admin can deactivate offensive users
async function deactivateUser(userId) {
  const response = await api.updateUser(userId, { 
    isActive: false 
  });
  utils.toast('User deactivated', 'success');
}
```

---

## 11. Testing Endpoints Locally

### Using curl
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"pass123"}'

# Login and save token
export TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Create post (requires token)
curl -X POST http://localhost:3000/api/posts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Content here...","published":true}'

# Get posts
curl http://localhost:3000/api/posts?page=1&limit=10
```

### Using VS Code REST Client
```http
### Create User
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@test.com",
  "password": "password123"
}

### Get All Posts
GET http://localhost:3000/api/posts?page=1&limit=10

### Create Post (with token from auth)
POST http://localhost:3000/api/posts
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "My First Post",
  "content": "This is my first post!",
  "tags": ["tutorial"],
  "published": true
}
```

---

## 12. Performance Optimizations in Use

### Pagination Reduces Load
```javascript
// Instead of loading 10,000 posts:
// Client only requests 10 at a time
GET /api/posts?page=1&limit=10
GET /api/posts?page=2&limit=10  // Next page when user scrolls

// Server returns pagination info:
{
  "page": 1,
  "limit": 10,
  "pages": 1000,    // Total pages
  "total": 10000,   // Total items
  "posts": [...]    // Only 10 posts
}
```

### Indexed Queries are Fast
```javascript
// Database has indexes:
// - author + published (for user posts)
// - tags (for tag filtering)
// - createdAt (for sorting)

// So these queries return instantly:
GET /api/posts/user/:userId        // Uses author index
GET /api/posts?tags=nodejs          // Uses tags index
GET /api/posts?page=1               // Uses createdAt index
```

---

This demonstrates the **complete workflow** from user registration to full interaction with the platform! 🚀
