// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 加载动画
    const loading = document.createElement('div');
    loading.className = 'loading';
    document.body.appendChild(loading);
    
    setTimeout(function() {
        loading.style.opacity = '0';
        setTimeout(function() {
            document.body.removeChild(loading);
        }, 500);
    }, 1000);
    
    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 滚动时的元素动画
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('section');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const isVisible = elementTop < window.innerHeight - 100 && elementBottom > 0;
            
            if (isVisible) {
                element.classList.add('fade-in');
            }
        });
    };
    
    // 初始检查
    animateOnScroll();
    
    // 滚动时检查
    window.addEventListener('scroll', animateOnScroll);
    
    // 表单提交处理
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // 简单验证
            if (!name || !email || !message) {
                alert('请填写所有必填字段');
                return;
            }
            
            // 模拟表单提交
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = '发送中...';
            submitButton.disabled = true;
            
            setTimeout(function() {
                submitButton.textContent = '发送成功！';
                
                // 重置表单
                contactForm.reset();
                
                setTimeout(function() {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
    
    // 项目卡片悬停效果增强
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 技能卡片悬停效果增强
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateY(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateY(0)';
        });
    });
    
    // 数字计数动画
    const animateNumbers = function() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(number => {
            const finalNumber = parseInt(number.textContent);
            const duration = 2000; // 动画持续时间（毫秒）
            const frameDuration = 1000 / 60; // 每帧持续时间
            const totalFrames = Math.round(duration / frameDuration);
            let frame = 0;
            
            const counter = setInterval(function() {
                frame++;
                const progress = frame / totalFrames;
                const currentNumber = Math.floor(progress * finalNumber);
                
                number.textContent = currentNumber + '+';
                
                if (frame === totalFrames) {
                    clearInterval(counter);
                }
            }, frameDuration);
        });
    };
    
    // 当滚动到关于我部分时触发数字动画
    const aboutSection = document.querySelector('#about');
    let numbersAnimated = false;
    
    window.addEventListener('scroll', function() {
        if (!numbersAnimated && aboutSection.getBoundingClientRect().top < window.innerHeight - 100) {
            animateNumbers();
            numbersAnimated = true;
        }
    });
    
    // 背景动画增强
    const bgAnimation = document.querySelector('.bg-animation');
    window.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        bgAnimation.style.transform = `translate(${mouseX * 10}px, ${mouseY * 10}px)`;
    });
    
    // 代码动画循环
    const codeLines = document.querySelectorAll('.code-line');
    setInterval(function() {
        codeLines.forEach((line, index) => {
            setTimeout(function() {
                line.style.opacity = '0';
                setTimeout(function() {
                    line.style.opacity = '1';
                }, 500);
            }, index * 200);
        });
    }, 5000);
});

// 视窗大小改变时重新检查元素可见性
window.addEventListener('resize', function() {
    const elements = document.querySelectorAll('section');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const isVisible = elementTop < window.innerHeight - 100;
        
        if (isVisible) {
            element.classList.add('fade-in');
        }
    });
});