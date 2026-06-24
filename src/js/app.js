const POSTS = [
  { img: 'Rectangle 20.png',      date: '17-02-2016' },
  { img: 'Rectangle 20 (1).png',  date: '15-03-2016' },
  { img: 'Rectangle 20 (2).png',  date: '11-04-2016' },
  { img: 'Rectangle 20 (3).png',  date: '28-05-2016' },
  { img: 'Rectangle 20 (4).png',  date: '09-08-2016' },
  { img: 'Rectangle 20 (5).png',  date: '22-09-2016' },
  { img: 'Rectangle 20 (6).png',  date: '14-11-2016' },
  { img: 'Rectangle 20 (7).png',  date: '03-01-2017' },
  { img: 'Rectangle 20 (8).png',  date: '19-02-2017' },
  { img: 'Rectangle 20 (9).png',  date: '07-04-2017' },
  { img: 'Rectangle 20 (10).png', date: '30-06-2017' },
  { img: 'Rectangle 20 (11).png', date: '12-08-2017' },
  { img: 'Rectangle 20 (12).png', date: '25-10-2017' },
  { img: 'Rectangle 20 (13).png', date: '08-12-2017' },
  { img: 'Rectangle 20 (14).png', date: '14-03-2018' },
  { img: 'Rectangle 20 (15).png', date: '27-06-2018' },
  { img: 'Rectangle 20 (16).png', date: '05-10-2018' },
].map(post => {
  const p = post.date.split('-');
  post.dateObj = new Date(+p[2], +p[1] - 1, +p[0]);
  return post;
});

const PAGE_SIZE = 8;
let currentPage = 1;
let filterFrom = null;
let filterTo = null;

let postsContainer = null;
let loadMoreBtn    = null;

function getFilteredPosts() {
  return POSTS.filter(post => {
    if (filterFrom && post.dateObj < filterFrom) return false;
    if (filterTo   && post.dateObj > filterTo)   return false;
    return true;
  });
}

const ICON_HEART   = '<svg class="icon icon-heart" width="18" height="18"><use href="#icon-Group"></use></svg>';
const ICON_COMMENT = '<svg class="icon icon-comment" width="18" height="18"><use href="#icon-Vector"></use></svg>';

function createPostHTML(post) {
  return '<article class="post-item">'
    + '<div class="post-thumb"><img src="images/' + post.img + '" alt="" loading="lazy" /></div>'
    + '<div class="post-body">'
      + '<div class="post-col">'
        + '<span class="post-col-label">Today</span>'
        + '<div class="post-col-stats">'
          + '<span class="stat">' + ICON_HEART + ' 128</span>'
          + '<span class="stat">' + ICON_COMMENT + ' 31</span>'
        + '</div>'
      + '</div>'
      + '<div class="post-col">'
        + '<span class="post-col-label">9-08-2016</span>'
        + '<div class="post-col-stats">'
          + '<span class="stat">' + ICON_HEART + ' 67</span>'
          + '<span class="stat">' + ICON_COMMENT + ' 22</span>'
        + '</div>'
      + '</div>'
      + '<div class="post-col post-col--upload">'
        + '<span class="post-col-label">Image upload</span>'
        + '<span class="post-col-date">' + post.date + '</span>'
      + '</div>'
    + '</div>'
  + '</article>';
}

function renderPosts(append = false) {
  const filtered = getFilteredPosts();

  if (filtered.length === 0) {
    postsContainer.innerHTML = '<p class="no-results">No posts found for the selected period.</p>';
    loadMoreBtn.style.display = 'none';
    return;
  }

  if (append) {
    const start    = (currentPage - 1) * PAGE_SIZE;
    const newPosts = filtered.slice(start, currentPage * PAGE_SIZE);
    postsContainer.insertAdjacentHTML('beforeend', newPosts.map(createPostHTML).join(''));
  } else {
    postsContainer.innerHTML = filtered.slice(0, currentPage * PAGE_SIZE).map(createPostHTML).join('');
  }

  loadMoreBtn.style.display = (currentPage * PAGE_SIZE >= filtered.length) ? 'none' : '';
}

function initViewToggle() {
  const btns = document.querySelectorAll('.view-btn');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      postsContainer.className = 'posts-container is-' + btn.dataset.view;
    });
  });
}

function initLoadMore() {
  loadMoreBtn.addEventListener('click', () => {
    currentPage++;
    renderPosts(true);
  });
}

function initDatepickers() {
  const fpFrom = flatpickr(document.getElementById('date-from'), {
    dateFormat: 'd-m-Y',
    allowInput: false,
    onChange: selectedDates => {
      filterFrom  = selectedDates[0] || null;
      currentPage = 1;
      renderPosts();
    }
  });

  const fpTo = flatpickr(document.getElementById('date-to'), {
    dateFormat: 'd-m-Y',
    allowInput: false,
    onChange: selectedDates => {
      filterTo    = selectedDates[0] || null;
      currentPage = 1;
      renderPosts();
    }
  });

  document.getElementById('clear-from').addEventListener('click', () => fpFrom.clear());
  document.getElementById('clear-to').addEventListener('click',   () => fpTo.clear());
}

document.addEventListener('DOMContentLoaded', () => {
  postsContainer = document.getElementById('posts-container');
  loadMoreBtn    = document.getElementById('load-more-btn');

  renderPosts();
  initViewToggle();
  initLoadMore();
  initDatepickers();
});
