export const posts = [
  {
    id: 1,
    imgGrid: 'assets/post1-md.jpg',
    imgList: 'assets/post1-sm.jpg',
    alt: 'post1',
    todayLikes: 128,
    todayComments: 31,
    date: '9-08-2016',
    dateLikes: 67,
    dateComments: 22,
    uploadDate: '11-04-2016',
  },
  {
    id: 2,
    imgGrid: 'assets/post2-md.jpg',
    imgList: 'assets/post2-sm.jpg',
    alt: 'post2',
    todayLikes: 128,
    todayComments: 31,
    date: '9-08-2016',
    dateLikes: 67,
    dateComments: 22,
    uploadDate: '11-04-2016',
  },
  {
    id: 3,
    imgGrid: 'assets/post3-md.jpg',
    imgList: 'assets/post3-sm.jpg',
    alt: 'post3',
    todayLikes: 200,
    todayComments: 45,
    date: '2-09-2016',
    dateLikes: 90,
    dateComments: 30,
    uploadDate: '15-05-2016',
  },
  {
    id: 4,
    imgGrid: 'assets/post4-md.jpg',
    imgList: 'assets/post4-sm.jpg',
    alt: 'post4',
    todayLikes: 95,
    todayComments: 12,
    date: '3-07-2016',
    dateLikes: 40,
    dateComments: 8,
    uploadDate: '22-03-2016',
  },
  {
    id: 5,
    imgGrid: 'assets/post5-md.jpg',
    imgList: 'assets/post5-sm.jpg',
    alt: 'post5',
    todayLikes: 310,
    todayComments: 67,
    date: '1-01-2017',
    dateLikes: 120,
    dateComments: 55,
    uploadDate: '05-12-2016',
  },
];

const postList = document.querySelector('#postList');

function createPost(post) {
  const view = postList.dataset.view;
  const img = view === 'grid' ? post.imgGrid : post.imgList;

  return `
    <article class="post">
      <img class="post-img" src="${img}" alt="${post.alt}" />
      <div class="post-body">
        <div class="post-card">
          <h4 class="post-title">Today</h4>
          <div class="post-stats">
            <div class="post-stats-item">
              <img src="assets/heart-icon.svg" alt="Likes" />
              <span>${post.todayLikes}</span>
            </div>
            <div class="post-stats-item">
              <img src="assets/post-icon.svg" alt="Comments" />
              <span>${post.todayComments}</span>
            </div>
          </div>
        </div>
        <div class="post-card">
          <h4 class="post-title">${post.date}</h4>
          <div class="post-stats">
            <div class="post-stats-item">
              <img src="assets/heart-icon.svg" alt="Likes" />
              <span>${post.dateLikes}</span>
            </div>
            <div class="post-stats-item">
              <img src="assets/post-icon.svg" alt="Comments" />
              <span>${post.dateComments}</span>
            </div>
          </div>
        </div>
        <div class="post-card">
          <h4 class="post-title">Image upload</h4>
          <span>${post.uploadDate}</span>
        </div>
      </div>
    </article>
  `;
}

export function renderPosts() {
  postList.innerHTML = posts.map(createPost).join('');
}
