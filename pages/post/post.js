import { Post } from "../../models/post.model.js";
import { PostService } from "../../services/post.services.js";
import { UserService } from "../../services/user.service.js";
import { CommentService } from "../../services/comment.service.js";  
import { Comment } from "../../models/comment.model.js"; 

export function init(postId) {
    console.log('Initializing post...');
    console.log('Post selected: ', postId);
    loadPost(postId);
}

function loadPost(postId) {
    const postService = new PostService();
    const userService = new UserService();
    const commentService = new CommentService();

     Promise.all([
        postService.find(postId),
        commentService.getByPost(postId)  
    ])
    .then(([postData, commentsData]) => {
        // Ahora obtener el usuario
        return userService.find(postData.userId)
            .then(userData => {
                const currentPost = new Post({ ...postData, user: userData });
                const comments = commentsData.map(c => new Comment(c));  
                displayPost(currentPost, comments); 
            });
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Unexpected error. Please try later');
    });
}

function displayPost(post, comments = []) {
    const postTitle = document.getElementById('post-title');
    if (postTitle) postTitle.innerText = post.title.toUpperCase();

    const postHeaderAuthor = document.getElementById('post-header-author-name');
    if (postHeaderAuthor) postHeaderAuthor.innerText = post.user.name;

    const postBody = document.getElementById('post-body');
    const postBodyFormatted = post.body.replaceAll('\n', '');
    if (postBody) postBody.innerText = `${postBodyFormatted} ${postBodyFormatted} ${postBodyFormatted}`;

    const postAuthorName = document.getElementById('author-name');
    if (postAuthorName) postAuthorName.innerText = post.user.name;

    const postAuthorEmail = document.getElementById('author-email');
    if (postAuthorEmail) postAuthorEmail.innerText = post.user.email;

    const postAuthorPhone = document.getElementById('author-phone');
    if (postAuthorPhone) postAuthorPhone.innerText = `(${post.user.getFormattedPhone()})`;

    const postAuthorNetwork = document.getElementById('author-network');
    if (postAuthorNetwork) postAuthorNetwork.href = post.user.website;

    renderComments(comments)
}

//renderizar comentarios

function renderComments(comments) {
    const commentsList = document.getElementById('comments-list');
    const commentsCount = document.getElementById('comments-count');
    const loadingState = document.getElementById('comments-loading');
    const emptyState = document.getElementById('comments-empty');

    if (!commentsList) return;

    // Actualizar contador
    if (commentsCount) {
        commentsCount.innerText = comments.length;
    }

    // Ocultar estado de carga
    if (loadingState) {
        loadingState.style.display = 'none';
    }

    // Limpiar lista
    commentsList.innerHTML = '';

    // Si no hay comentarios → mostrar estado vacío
    if (!comments || comments.length === 0) {
        if (emptyState) {
            emptyState.style.display = 'block';
        }
        commentsList.style.display = 'none';
        return;
    }

    // Ocultar estado vacío
    if (emptyState) {
        emptyState.style.display = 'none';
    }

    // Mostrar lista de comentarios
    commentsList.style.display = 'flex';

    // Renderizar cada comentario (creando elementos DOM)
    comments.forEach(comment => {
        const commentItem = document.createElement('div');
        commentItem.className = 'comment-item';

        // Header
        const headerDiv = document.createElement('div');
        headerDiv.className = 'comment-header';

        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'comment-avatar';
        avatarDiv.textContent = comment.getInitials();

        const authorInfoDiv = document.createElement('div');
        authorInfoDiv.className = 'comment-author-info';

        const nameP = document.createElement('p');
        nameP.className = 'comment-author-name';
        nameP.textContent = comment.name;

        const emailP = document.createElement('p');
        emailP.className = 'comment-author-email';
        emailP.textContent = comment.email;

        authorInfoDiv.appendChild(nameP);
        authorInfoDiv.appendChild(emailP);

        headerDiv.appendChild(avatarDiv);
        headerDiv.appendChild(authorInfoDiv);

        // Body
        const bodyDiv = document.createElement('div');
        bodyDiv.className = 'comment-body';

        const bodyP = document.createElement('p');
        bodyP.textContent = comment.body;

        bodyDiv.appendChild(bodyP);

        commentItem.appendChild(headerDiv);
        commentItem.appendChild(bodyDiv);

        commentsList.appendChild(commentItem);
    });
}




