// 全局应用状态
const AppState = {
    currentUser: {
        id: 'user_001',
        name: '一朵',
        avatar: '一',
        points: 1280,
        level: 'VIP3'
    },
    wishes: [
        {
            id: 'wish_001',
            userId: 'user_002',
            userName: '星星',
            userAvatar: '星',
            content: '今天是我朋友的生日，可以对她说一句：你要永远开心吗',
            budget: 50,
            deadline: '2024-11-07',
            format: '文字',
            likes: 128,
            shares: 45,
            favorites: 23,
            acceptedCount: 12,
            createdAt: '2024-11-04T10:00:00',
            category: '收集祝福'
        },
        {
            id: 'wish_002',
            userId: 'user_003',
            userName: '阳光',
            userAvatar: '阳',
            content: '想为妈妈收集100条语音祝福，祝她生日快乐！',
            budget: 200,
            deadline: '2024-11-11',
            format: '语音',
            likes: 89,
            shares: 32,
            favorites: 15,
            acceptedCount: 8,
            createdAt: '2024-11-04T15:00:00',
            category: '感人瞬间'
        }
    ],
    creators: [
        {
            id: 'creator_001',
            name: 'LOVE 一朵',
            avatar: 'L',
            skills: ['才艺', '文字创作', '语音祝福'],
            rating: 4.9,
            completedOrders: 156,
            responseTime: '5分钟',
            status: '接单中',
            description: '擅长文字创作和语音祝福，用心为每一个心愿送上温暖'
        },
        {
            id: 'creator_002',
            name: '视频剪辑师',
            avatar: 'V',
            skills: ['视频', '剪辑', '特效制作'],
            rating: 4.8,
            completedOrders: 89,
            responseTime: '10分钟',
            status: '接单中',
            description: '专业视频剪辑，特效制作，让你的祝福视频更加精彩'
        }
    ],
    events: [
        {
            id: 'event_001',
            title: '今日温暖榜',
            type: 'ranking',
            participants: [
                { name: '一朵', points: 128 },
                { name: '星星', points: 89 },
                { name: '阳光', points: 76 }
            ]
        },
        {
            id: 'event_002',
            title: '公益：你祝福，我捐钱',
            type: 'charity',
            currentAmount: 2568,
            targetAmount: 3000,
            description: '每完成一单，平台捐赠1元'
        }
    ]
};

// 工具函数
const Utils = {
    // 格式化时间
    formatTime: (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) return '刚刚';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
        if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;
        
        return date.toLocaleDateString('zh-CN');
    },
    
    // 格式化金额
    formatCurrency: (amount) => {
        return `¥${amount}`;
    },
    
    // 计算剩余时间
    getRemainingTime: (deadline) => {
        const now = new Date();
        const end = new Date(deadline);
        const diff = end - now;
        
        if (diff <= 0) return '已截止';
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        if (days > 0) return `${days}天`;
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        return `${hours}小时`;
    }
};

// 心愿相关功能
const WishManager = {
    // 点赞心愿
    likeWish: (wishId) => {
        const wish = AppState.wishes.find(w => w.id === wishId);
        if (wish) {
            wish.likes += 1;
            return true;
        }
        return false;
    },
    
    // 收藏心愿
    favoriteWish: (wishId) => {
        const wish = AppState.wishes.find(w => w.id === wishId);
        if (wish) {
            wish.favorites += 1;
            return true;
        }
        return false;
    },
    
    // 分享心愿
    shareWish: (wishId) => {
        const wish = AppState.wishes.find(w => w.id === wishId);
        if (wish) {
            wish.shares += 1;
            return true;
        }
        return false;
    }
};

// 接单相关功能
const OrderManager = {
    // 接单
    acceptOrder: (creatorId, wishId) => {
        const creator = AppState.creators.find(c => c.id === creatorId);
        const wish = AppState.wishes.find(w => w.id === wishId);
        
        if (creator && wish) {
            wish.acceptedCount += 1;
            return {
                success: true,
                message: '接单成功！'
            };
        }
        
        return {
            success: false,
            message: '接单失败，请重试'
        };
    },
    
    // 获取接单者列表
    getCreators: (filter = {}) => {
        let creators = [...AppState.creators];
        
        if (filter.skill) {
            creators = creators.filter(creator => 
                creator.skills.includes(filter.skill)
            );
        }
        
        if (filter.sortBy === 'rating') {
            creators.sort((a, b) => b.rating - a.rating);
        } else if (filter.sortBy === 'orders') {
            creators.sort((a, b) => b.completedOrders - a.completedOrders);
        }
        
        return creators;
    }
};

// 活动相关功能
const EventManager = {
    // 获取活动列表
    getEvents: () => {
        return AppState.events;
    },
    
    // 参与活动
    joinEvent: (eventId) => {
        const event = AppState.events.find(e => e.id === eventId);
        if (event) {
            return {
                success: true,
                message: '参与活动成功！'
            };
        }
        return {
            success: false,
            message: '参与活动失败'
        };
    }
};

// 盲盒相关功能
const MysteryBoxManager = {
    // 购买盲盒
    buyBox: (price) => {
        const boxes = {
            3: ['模板祝福', '特效贴纸'],
            6: ['限定语音', '折扣券'],
            9: ['加急券', '神秘大奖']
        };
        
        const items = boxes[price] || [];
        const randomItem = items[Math.floor(Math.random() * items.length)];
        
        return {
            success: true,
            item: randomItem,
            message: `恭喜获得：${randomItem}`
        };
    },
    
    // 获取任务盲盒
    getTaskBox: (taskType) => {
        const tasks = {
            'publish': '发布心愿',
            'share': '转发心愿',
            'review': '完成评语'
        };
        
        return {
            success: true,
            task: tasks[taskType],
            reward: '盲盒+1'
        };
    }
};

// 用户相关功能
const UserManager = {
    // 获取用户信息
    getUserInfo: () => {
        return AppState.currentUser;
    },
    
    // 更新用户信息
    updateUserInfo: (updates) => {
        Object.assign(AppState.currentUser, updates);
        return {
            success: true,
            message: '用户信息更新成功'
        };
    },
    
    // 获取用户订单
    getUserOrders: () => {
        return [
            {
                id: 'order_001',
                wishId: 'wish_001',
                status: '进行中',
                createdAt: '2024-11-04T10:00:00',
                deadline: '2024-11-07'
            }
        ];
    }
};

// 页面初始化
const initApp = () => {
    console.log('心愿祝福平台初始化完成');
    
    // 绑定全局事件
    bindEvents();
    
    // 初始化页面数据
    if (typeof initPage === 'function') {
        initPage();
    }
};

// 绑定全局事件
const bindEvents = () => {
    // 底部导航激活状态
    const currentPage = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage || 
            (currentPage === 'index.html' && href === './') ||
            (currentPage === '' && href === 'index.html')) {
            item.classList.add('active');
        }
    });
    
    // 搜索功能
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const keyword = e.target.value.trim();
            if (keyword.length > 0) {
                // 实现搜索逻辑
                console.log('搜索关键词:', keyword);
            }
        });
    }
};

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// 导出到全局作用域
window.AppState = AppState;
window.Utils = Utils;
window.WishManager = WishManager;
window.OrderManager = OrderManager;
window.EventManager = EventManager;
window.MysteryBoxManager = MysteryBoxManager;
window.UserManager = UserManager;