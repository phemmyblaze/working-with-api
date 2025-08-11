let postTile = document.getElementById('post-title')
let postBody = document.getElementById('post-body')
let postForm = document.getElementById('post-form')
let postContainer = document.getElementById('posts-container')
let emptyState = document.getElementById('empty-state')
let allPosts = []
let userPostCounter = 1001




postForm.addEventListener('submit',  (e) => {
    e.preventDefault();

    console.log('Form submitted')
    createPost()
})


const showLoading = () => {
    emptyState.style.display = 'block'
    postContainer.style.display = 'none'

    emptyState.innerHTML = `
        <div class="text-center py-16 fade-in-up">
            <div class="bg-white rounded-3xl p-12 shadow-xl max-w-md mx-auto">
                <div class="text-6xl text-purple-300 mb-4">
                    <i class="fas fa-spinner fa-spin"></i>
                </div>
                <h3 class="text-2xl font-bold text-gray-600 mb-2">Loading post</h3>
                <p class="text-gray">Please wait your content is loading</p>
            
            
            </div>


        </div>
    
    `
};


const getPost = () => {
    showLoading()

    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => {
        if(!response.ok ) {
            throw new Error('Something cameup while fetching')
        }
        return response.json()
    }).then((data) => {
        allPosts = data.map(post => ({
            ...post,
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),

            readTime: Math.ceil(post.body.split(' ').length / 200),
            isUserPost: false
        }))

        renderPost()
    })
    .catch((error) => {
        console.error('Error fetching post:', error)
    })
}


const renderPost = () => {
    if (allPosts.length === 0) {
        emptyState.style.display = 'block'
        postContainer.style.display = 'none'

        emptyState.innerHTML `
            <div class="text-center py-16 fade-in-up">
                <div class="bg-white rounded-3xl p-12 shadow-xl max-w-md mx-auto">
                <div class="text-6xl text-gray-300 mb-4">
                    <i class="fas fa-feather-alt"></i>
                </div>
                <h3 class="text-2xl font-bold text-gray-400 mb-2">No posts yet</h3>
                <p class="text-gray-500">Be the first to share your story!</p>
                </div>
            </div>
        
        
        `;
    } else {
        emptyState.style.display = 'none'
        postContainer.style.display = 'grid'


        postContainer.innerHTML =  allPosts.map(post => `
            <div class="post-card bg-white rounded-3xl p-6 shadow-xl border border-gray-100 fade-in-up">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center space-x-2 text-sm text-gray-500">
                        <i class="fas fa-calendar-alt"></i>
                        <span>${post.date}</span>
                        <span>•</span>
                        <i class="fas fa-clock"></i>
                        <span>${post.readTime} min read</span>
                        ${post.isUserPost ? '<span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold ml-2">Your Post</span>' : ''}
                    </div>

                    ${post.isUserPost ? `
                        <button 
                            onclick="deletePost(${post.id})" 
                            class="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-full transition-all duration-300"
                            title="Delete post"
                        >
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    ` : ''}

                </div>

                <h3 class="text-xl font-bold text-gray-800 mb-3 hover:text-purple-600 transition-colors duration-300 cursor-pointer">
                     ${post.title}
                </h3>
                    
                <p class="text-gray-600 leading-relaxed mb-4">
                    ${post.body.length > 150 ? post.body.substring(0, 150) + '...' : post.body}
                </p>

                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                        <button class="flex items-center space-x-1 hover:text-red-500 transition-colors duration-300">
                            <i class="far fa-heart"></i>
                            <span>${Math.floor(Math.random() * 50)}</span>
                        </button>
                        <button class="flex items-center space-x-1 hover:text-blue-500 transition-colors duration-300">
                            <i class="far fa-comment"></i>
                            <span>${Math.floor(Math.random() * 20)}</span>
                        </button>
                        <button class="flex items-center space-x-1 hover:text-green-500 transition-colors duration-300">
                            <i class="far fa-share-square"></i>
                            <span>Share</span>
                        </button>
                    </div>
                    
                    <button class="text-purple-600 hover:text-purple-800 font-semibold text-sm transition-colors duration-300">
                        Read more →
                    </button>
                </div>



            </div>
            
            
            
        `).join("")
    }
}


const createPost = () => {
    const title =  postTile.value.trim()
    const body =  postBody.value.trim()



    if(!title || !body) {
        showNotification('Please fill in both title and body content', 'error');
        return;
    }


    const newPost = {
        id: userPostCounter++,
        title: title,
        body: body,
        userId: 1,
        date: new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        readTime: Math.ceil(body.split('').length / 200),
        isUserPost: true
    }


    allPosts.unshift(newPost);

    postForm.reset()


    renderPost()


    showNotification('Post successfully created', 'success')


    const submitBtn = postForm.querySelector('button[type="submit"]');

    const originalText = submitBtn.innerHTML;

    submitBtn.innerHtml = `<i class="fas fa-check mr-1"></i> Published`;

    submitBtn.classList.add('bg-green-500')

    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('bg-green-500')
    })

}


const showNotification = (message, type='info') => {
    const notification = document.createElement('div');

    notification.className= `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full 
    transition-transform duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        'bg-blue-500 text-white' 
    }`;

    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `

    document.body.appendChild(notification);


    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100)


    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300)
    }, 3000)
}

const deletePost = (id) => {
    if(confirm('Are you sure you want to delete this post')) {
        allPosts = allPosts.filter(post => post.id !== id)
        renderPost();

        showNotification('Post successfully deleted', 'success');
    }

}





getPost()





