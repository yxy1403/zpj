// 作品数据
const works = [
  {
    id: 1,
    type: 'xiaohiehe',
    title: '准大学生必修科目之steam上玩什么',
    description: '面向准大学生的Steam游戏推荐文章。',
    date: '2024.06',
    cover: 'cover1.png',
    content: `
      <h3>数据表现</h3>
      <ul>
        <li>阅读量：2,208</li>
        <li>点赞：21</li>
        <li>评论：16</li>
      </ul>
      
      <a href="https://www.xiaoheihe.cn/app/bbs/link/183447137" target="_blank" class="modal-link">
        查看原文
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </a>
    `
  },
  {
    id: 2,
    type: 'xiaohiehe',
    title: '三角洲s10新赛季实锤内容解析',
    description: '三角洲行动S10赛季更新内容解析文章。',
    date: '2024.06',
    cover: 'cover2.png',
    content: `
      <h3>数据表现</h3>
      <ul>
        <li>阅读量：23,353</li>
        <li>点赞：174</li>
        <li>评论：73</li>
      </ul>
      
      <a href="https://www.xiaoheihe.cn/app/bbs/link/183419774" target="_blank" class="modal-link">
        查看原文
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </a>
    `
  },
  {
    id: 3,
    type: 'project',
    title: '王者荣耀200人高校赛复盘文档',
    description: '赛事全流程复盘报告，包含执行细节、数据统计与问题分析。',
    date: '2024',
    cover: 'cover3.jpg',
    content: `
      <h3>文档内容</h3>
      <p>完整复盘晋中学院王者荣耀高校赛的全流程，从前期策划到赛后总结，包含数据统计和改进建议。</p>
      
      <h3>核心模块</h3>
      <ul>
        <li>赛事策划与执行全流程</li>
        <li>数据统计与分析</li>
        <li>问题与不足复盘</li>
        <li>后续改进建议</li>
      </ul>
      
      <a href="作品集_闫新悦.docx" download class="modal-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        下载 Word 文档
      </a>
    `
  }
];

// DOM Elements
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const portfolioGrid = document.getElementById('portfolioGrid');
const tabBtns = document.querySelectorAll('.tab-btn');
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

// 移动端导航切换
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 点击导航链接
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// 滚动时更新导航状态
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// 渲染作品卡片
function renderWorks(filter = 'all') {
  const filteredWorks = filter === 'all' 
    ? works 
    : works.filter(work => work.type === filter);
  
  portfolioGrid.innerHTML = filteredWorks.map(work => `
    <article class="work-card" data-id="${work.id}">
      <div class="work-cover">
        <img src="${work.cover}" alt="${work.title}" class="work-cover-image">
        <span class="work-type-badge">${work.type === 'project' ? '项目经历' : '小黑盒'}</span>
      </div>
      <div class="work-body">
        <h3 class="work-title">${work.title}</h3>
        <p class="work-desc">${work.description}</p>
        <time class="work-date">${work.date}</time>
      </div>
    </article>
  `).join('');
  
  // 绑定点击事件
  document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('click', () => {
      const workId = parseInt(card.dataset.id);
      openModal(workId);
    });
  });
}

// Tab 切换
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderWorks(btn.dataset.tab);
  });
});

// 打开弹窗
function openModal(workId) {
  const work = works.find(w => w.id === workId);
  if (!work) return;
  
  modalContent.innerHTML = `
    <span class="modal-type">${work.type === 'project' ? '项目经历' : '小黑盒文章'}</span>
    <h2 class="modal-title">${work.title}</h2>
    <div class="modal-body">
      ${work.content}
    </div>
  `;
  
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// 关闭弹窗
function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// 滚动动画
function handleScrollAnimation() {
  const animateItems = document.querySelectorAll('.animate-item');
  
  animateItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (itemTop < windowHeight - 100) {
      item.classList.add('visible');
    }
  });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  renderWorks();
  handleScrollAnimation();
  window.addEventListener('scroll', handleScrollAnimation);
});
