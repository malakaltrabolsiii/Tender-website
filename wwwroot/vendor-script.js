// بيانات المناقصات المتاحة للشركات
const availableTenders = [
    {
        id: 1,
        title: "توريد أجهزة حاسب آلي للمدارس",
        description: "توريد 500 جهاز حاسب آلي مع شاشات LCD وطابعات ليزر لجميع مدارس المنطقة. يجب أن تكون الأجهزة مطابقة للمواصفات القياسية وتشمل ضمان لمدة 3 سنوات مع خدمة صيانة.",
        category: "technology",
        department: "وزارة التعليم",
        budget: "2500000",
        duration: "120",
        publishDate: "2024-01-15",
        deadline: "2024-03-15",
        status: "active",
        offersCount: 8,
       
    },
    {
        id: 2,
        title: "إنشاء شبكة إنترنت للمباني الحكومية",
        description: "تصميم وتنفيذ شبكة إنترنت فائقة السرعة لمجمع المباني الحكومية الجديد. يتضمن العمل تركيب كابلات فايبر وأجهزة راوتر متطورة وأنظمة أمان شبكية.",
        category: "technology",
        department: "وزارة الاتصالات",
        budget: "1800000",
        duration: "90",
        publishDate: "2024-01-10",
        deadline: "2024-02-10",
        status: "active",
        offersCount: 5,
       
    },
    {
        id: 3,
        title: "تطوير نظام إدارة الموارد البشرية",
        description: "تطوير نظام متكامل لإدارة شؤون الموظفين يتضمن إدارة الرواتب والإجازات والتقارير الإدارية. يجب أن يكون النظام متوافق مع أنظمة الحكومة الإلكترونية.",
        category: "services",
        department: "وزارة الموارد البشرية",
        budget: "3200000",
        duration: "150",
        publishDate: "2024-01-05",
        deadline: "2024-03-05",
        status: "active",
        offersCount: 12,
       
    },
    {
        id: 4,
        title: "تأمين الأثاث المكتبي للمكاتب الجديدة",
        description: "تأمين وتوريد الأثاث المكتبي الحديث للمكاتب الإدارية الجديدة. يشمل المكاتب، الكراسي، خزانات الملفات، وأثاث غرف الاجتماعات.",
        category: "supplies",
        department: "وزارة الإسكان",
        budget: "850000",
        duration: "60",
        publishDate: "2024-01-08",
        deadline: "2024-02-08",
        status: "active",
        offersCount: 3,
        
    },
    {
        id: 5,
        title: "صيانة وتشغيل أنظمة التكييف",
        description: "تقديم خدمات الصيانة والتشغيل لأنظمة التكييف المركزية للمباني الحكومية لمدة سنة قابلة للتجديد.",
        category: "services",
        department: "وزارة الصحة",
        budget: "1200000",
        duration: "365",
        publishDate: "2024-01-12",
        deadline: "2024-02-12",
        status: "active",
        offersCount: 6,
        
    }
];

// عرض المناقصات المتاحة
function displayAvailableTenders() {
    const tendersGrid = document.getElementById('tendersGrid');
    const emptyState = document.getElementById('emptyState');

    if (!tendersGrid) return;

    // الحصول على عوامل التصفية
    const categoryFilter = document.getElementById('categoryFilter')?.value || '';
    const searchTerm = document.getElementById('searchTenders')?.value.toLowerCase() || '';

    // تصفية المناقصات
    let filteredTenders = availableTenders.filter(tender => {
        const matchesCategory = !categoryFilter || tender.category === categoryFilter;
        const matchesSearch = !searchTerm || 
            tender.title.toLowerCase().includes(searchTerm) ||
            tender.description.toLowerCase().includes(searchTerm) ||
            tender.department.toLowerCase().includes(searchTerm);
        
        return matchesCategory && matchesSearch;
    });

    // عرض المناقصات أو رسالة عدم وجود بيانات
    if (filteredTenders.length === 0) {
        tendersGrid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    } else {
        tendersGrid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        
        tendersGrid.innerHTML = '';
        filteredTenders.forEach(tender => {
            const tenderCard = createTenderCard(tender);
            tendersGrid.appendChild(tenderCard);
        });
    }
}

// إنشاء بطاقة مناقصة للشركات
function createTenderCard(tender) {
    const card = document.createElement('div');
    card.className = `tender-card ${tender.featured ? 'featured' : ''}`;
    
    const daysRemaining = getDaysRemaining(tender.deadline);
    const categoryText = getCategoryText(tender.category);

    card.innerHTML = `
        
        
        <div class="tender-card-header">
            <h3 class="tender-card-title">${tender.title}</h3>
            <span class="status status-active">نشطة</span>
        </div>

        <div class="tender-card-meta">
            <span class="tender-meta-item">🏢 ${tender.department}</span>
            <span class="tender-meta-item">📁 ${categoryText}</span>
            <span class="tender-meta-item">👥 ${tender.offersCount} عروض</span>
        </div>

        <div class="tender-card-description">
            ${tender.description}
        </div>

        <div class="tender-card-details">
            <div class="tender-detail-item">
                <span class="tender-detail-label">الميزانية</span>
                <span class="tender-detail-value">${numberWithCommas(tender.budget)} ريال</span>
            </div>
            <div class="tender-detail-item">
                <span class="tender-detail-label">المدة</span>
                <span class="tender-detail-value">${tender.duration} يوم</span>
            </div>
            <div class="tender-detail-item">
                <span class="tender-detail-label">تاريخ النشر</span>
                <span class="tender-detail-value">${tender.publishDate}</span>
            </div>
            <div class="tender-detail-item">
                <span class="tender-detail-label">آخر موعد</span>
                <span class="tender-detail-value">${tender.deadline}</span>
            </div>
        </div>

        <div class="tender-card-actions">
            
            <button class="btn-submit-offer" onclick="submitOffer(${tender.id})">
                تقديم عرض
            </button>
        </div>
    `;

    return card;
}


// تقديم عرض على مناقصة
function submitOffer(tenderId) {
    const tender = availableTenders.find(t => t.id === tenderId);
    if (!tender) return;

    // التحقق من تاريخ الانتهاء
    const deadline = new Date(tender.deadline);
    const today = new Date();
    
    if (deadline < today) {
        alert('❌ انتهت فترة التقديم على هذه المناقصة');
        return;
    }

    alert(`✅ سيتم توجيهك إلى نموذج تقديم العرض على مناقصة: "${tender.title}"`);
    // في التطبيق الحقيقي: window.location.href = `offer.html?tenderId=${tenderId}`;
}



// البحث في المناقصات
function searchTenders() {
    displayAvailableTenders();
}

// تصفية المناقصات
function filterTenders() {
    displayAvailableTenders();
}

// ترتيب المناقصات
function sortTenders() {
    displayAvailableTenders();
}

// إعادة تعيين الفلاتر
function resetFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('searchTenders').value = '';
    document.getElementById('sortTenders').value = 'newest';
    displayAvailableTenders();
}

// دوال التنقل
function viewAllTenders() {
    window.location.href = 'company-tenders.html';
}

function viewMyOffers() {
    alert('سيتم توجيهك إلى صفحة عروضي');
    // window.location.href = 'my-offers.html';
}

function viewWonTenders() {
    alert('سيتم عرض العروض الفائزة');
}

function manageProfile() {
    alert('سيتم فتح إعدادات الحساب');
}

// دوال مساعدة
function getCategoryText(category) {
    const categoryMap = {
        'technology': 'تكنولوجيا المعلومات',
        'construction': 'إنشاءات ومقاولات',
        'services': 'خدمات',
        'supplies': 'توريدات'
    };
    return categoryMap[category] || category;
}

function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function getDaysRemaining(deadline) {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 0) {
        return `متبقي ${diffDays} يوم`;
    } else {
        return 'منتهية';
    }
}

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل الصفحة بنجاح');
    
    // إذا كنا في صفحة المناقصات المتاحة، قم بعرضها
    if (document.querySelector('.main-content h2')?.textContent === 'المناقصات المتاحة') {
        console.log('عرض المناقصات المتاحة');
        displayAvailableTenders();
    }

    // إغلاق النوافذ المنبثقة عند النقر خارجها
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('tenderDetailsModal');
        if (e.target === modal) {
            closeTenderModal();
        }
    });

    // زر تسجيل الخروج
    document.querySelector('.logout-btn')?.addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
            alert('تم تسجيل الخروج بنجاح');
            window.location.href = 'login.html';
        }
    });

    // إدخال البحث عند الضغط على Enter
    document.getElementById('searchTenders')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchTenders();
        }
    });
});