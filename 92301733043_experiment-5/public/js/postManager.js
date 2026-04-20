// Post Manager
class PostManager {
  constructor() {
    this.currentPage = 1;
    this.limit = 10;
    this.posts = [];
    this.filtering = false;
  }

  async loadPosts(page = 1, filters = {}) {
    try {
      utils.show(utils.id('loading'));
      const response = await api.getPosts(page, this.limit, filters);
      this.posts = response.posts;
      this.currentPage = page;
      return response;
    } catch (error) {
      utils.toast(error.message, 'error');
      throw error;
    } finally {
      utils.hide(utils.id('loading'));
    }
  }

  async createPost(postData) {
    try {
      utils.show(utils.id('loading'));
      const response = await api.createPost(postData);
      utils.toast('Post created successfully!', 'success');
      return response;
    } catch (error) {
      utils.toast(error.message, 'error');
      throw error;
    } finally {
      utils.hide(utils.id('loading'));
    }
  }

  async updatePost(id, postData) {
    try {
      utils.show(utils.id('loading'));
      const response = await api.updatePost(id, postData);
      utils.toast('Post updated successfully!', 'success');
      return response;
    } catch (error) {
      utils.toast(error.message, 'error');
      throw error;
    } finally {
      utils.hide(utils.id('loading'));
    }
  }

  async deletePost(id) {
    try {
      if (!confirm('Are you sure you want to delete this post?')) return;
      utils.show(utils.id('loading'));
      await api.deletePost(id);
      utils.toast('Post deleted successfully!', 'success');
      return true;
    } catch (error) {
      utils.toast(error.message, 'error');
      throw error;
    } finally {
      utils.hide(utils.id('loading'));
    }
  }

  async likePost(id) {
    try {
      const response = await api.likePost(id);
      return response;
    } catch (error) {
      utils.toast(error.message, 'error');
      throw error;
    }
  }

  async addComment(id, text) {
    try {
      const response = await api.addComment(id, text);
      return response;
    } catch (error) {
      utils.toast(error.message, 'error');
      throw error;
    }
  }

  async deleteComment(postId, commentId) {
    try {
      if (!confirm('Delete this comment?')) return;
      await api.deleteComment(postId, commentId);
      utils.toast('Comment deleted!', 'success');
      return true;
    } catch (error) {
      utils.toast(error.message, 'error');
      throw error;
    }
  }

  renderPostCard(post) {
    const isLiked = post.likes.some((like) => like._id === authManager.user?._id);
    const likeCount = post.likes.length;

    return `
      <article class="post-card">
        <div class="post-header">
          <div class="user-info">
            <div class="avatar">${post.author.name.charAt(0).toUpperCase()}</div>
            <div>
              <h3><a href="/user/?id=${post.author._id}">${post.author.name}</a></h3>
              <time>${utils.timeAgo(post.createdAt)}</time>
            </div>
          </div>
          ${authManager.user?._id === post.author._id || authManager.user?.role === 'admin' ? `
            <div class="post-actions">
              <button class="btn-edit" onclick="editPost('${post._id}')">Edit</button>
              <button class="btn-delete" onclick="deletePostHandler('${post._id}')">Delete</button>
            </div>
          ` : ''}
        </div>
        <h2><a href="/post/?id=${post._id}">${post.title}</a></h2>
        ${post.description ? `<p class="description">${post.description}</p>` : ''}
        ${post.tags?.length ? `
          <div class="tags">
            ${post.tags.map((tag) => `<span class="tag">#${tag}</span>`).join('')}
          </div>
        ` : ''}
        <div class="post-meta">
          <span>👁️ ${post.views} views</span>
          <span>💬 ${post.comments?.length || 0} comments</span>
        </div>
        <div class="post-actions">
          <button class="btn-like ${isLiked ? 'liked' : ''}" onclick="likePostHandler('${post._id}')">
            ❤️ ${likeCount}
          </button>
          <button class="btn-comment" onclick="toggleComments('${post._id}')">💬 Comment</button>
        </div>
      </article>
    `;
  }
}

const postManager = new PostManager();

// Post handlers
async function deletePostHandler(id) {
  if (await postManager.deletePost(id)) {
    await postManager.loadPosts(postManager.currentPage);
    renderPosts();
  }
}

async function likePostHandler(id) {
  if (!authManager.isAuthenticated) {
    utils.toast('Please login to like posts', 'info');
    return;
  }
  await postManager.likePost(id);
  // Note: In real app, would update UI more efficiently
}

function toggleComments(postId) {
  if (!authManager.isAuthenticated) {
    utils.toast('Please login to comment', 'info');
    return;
  }
  // Show comment form (would be implemented in full app)
  utils.toast('Comment feature coming soon!', 'info');
}

function editPost(id) {
  // Navigate to edit page
  window.location.href = `/edit/?id=${id}`;
}
