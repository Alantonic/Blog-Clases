import { Post } from '../../Models/post.model.js';
import { User } from '../../Models/user.model.js';
import { PostService } from '../../services/post.services.js';
import { UserService } from '../../services/user.service.js';
import { displayPage } from '../../scripts/navigation.js';  


export function init(postId) {
    console.log('Initializing post...');
    console.log('Post selected: ', postId);
    loadPost(postId);
}

// 3. FUNCIÓN ASYNC (porque usa await)
async function loadPost(postId) {
    const postServices = new PostService();  
    const userService = new UserService();    

    try {
        
        const [postsData, usersData] = await Promise.all([
            postServices.getAll(),
            userService.getAll()
        ]);

        
        const posts = postsData.map(postData => {
            const author = usersData.find(user => user.id == postData.userId);
            
           
            const post = new Post({ ...postData, user: author });
            return post;
        });


        displayPost(posts);

    } catch (error) {
        console.log('Error: ', error);
        alert('Unexpected error');
    }
}
async function displayPost(post) {


  // obtener el div para desplegar la lista
    let postsList = document.getElementById('postsList');

    // limpiamos el contenido
    postsList.innerHTML = '';

    // obtener el html de la card
    const cardResponse = await fetch('components/post-card/post-card.html');
    const component = await cardResponse.text();

    // crea la nueva hoja de estilos de las cards
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'components/post-card/post-card.css';
    link.dataset.pageStyle = 'post-card';

    // inserta la hoja de estilos en el head del index
    document.head.appendChild(link);

    // generar cada card en base al arreglo de posts
    post.forEach(post => {
        // genera un div temporal
        const temp = document.createElement('div');
        temp.innerHTML = component;

        // encuentra los elementos del componente y reasignalos
        const postId = document.getElementById('post-id');
        if (postId) postId.id += `-${post.id}`;
        
        const authorName = document.getElementById('author-name');
        if (authorName) {
            authorName.id += `-${post.user.id}`;
            authorName.innerText = post.user.name;
        }

        const authorNickname = document.getElementById('author-nickname');
        if (authorNickname) {
            authorNickname.id += `-${post.user.id}`;
            authorNickname.innerText = post.user.username;
        }

        const postTitle = document.getElementById('post-title');
        if (postTitle) {
            postTitle.id += `-${post.id}`;
            postTitle.innerText = post.title.toUpperCase();
        }

        const postReadButton = document.getElementById('post-read-btn');
        if (postReadButton) {
            postReadButton.id += `-${post.id}`;
            postReadButton.addEventListener('click', () => displayPage('post', post.id));
        }

        // obtener el template
        const template = temp.querySelector('template');

        // inserta el template
        postsList.appendChild(template.content.cloneNode(true));
    });
}
