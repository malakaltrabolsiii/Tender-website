// بيانات المناقصات المنشورة
const myPublishedTenders = [
    {
        id: 1,
        title: "توريد أجهزة حاسب آلي للمدارس",
        description: "توريد 500 جهاز حاسب آلي مع شاشات LCD وطابعات ليزر لجميع مدارس المنطقة. يجب أن تكون الأجهزة مطابقة للمواصفات القياسية وتشمل ضمان لمدة 3 سنوات مع خدمة صيانة.",
        budget: "2500000",
        duration: "120",
        publishDate: "2024-01-15",
        deadline: "2024-03-15",
        status: "active",
        offersCount: 3
    },
    {
        id: 2,
        title: "إنشاء شبكة إنترنت للمباني الحكومية",
        description: "تصميم وتنفيذ شبكة إنترنت فائقة السرعة لمجمع المباني الحكومية الجديد. يتضمن العمل تركيب كابلات فايبر وأجهزة راوتر متطورة وأنظمة أمان شبكية.",
        budget: "1800000",
        duration: "90",
        publishDate: "2024-01-10",
        deadline: "2024-02-10",
        status: "active",
        offersCount: 1
    },
    {
        id: 3,
        title: "تطوير نظام إدارة الموارد البشرية",
        description: "تطوير نظام متكامل لإدارة شؤون الموظفين يتضمن إدارة الرواتب والإجازات والتقارير الإدارية. يجب أن يكون النظام متوافق مع أنظمة الحكومة الإلكترونية.",
        budget: "3200000",
        duration: "150",
        publishDate: "2023-12-01",
        deadline: "2024-01-01",
        status: "expired",
        offersCount: 5
    },
    {
        id: 4,
        title: "تأمين الأثاث المكتبي للمكاتب الجديدة",
        description: "تأمين وتوريد الأثاث المكتبي الحديث للمكاتب الإدارية الجديدة. يشمل المكاتب، الكراسي، خزانات الملفات، وأثاث غرف الاجتماعات.",
        budget: "850000",
        duration: "60",
        publishDate: "2023-11-20",
        deadline: "2023-12-20",
        status: "expired",
        offersCount: 0
    }
];

// عرض المناقصات المنشورة
function displayMyTenders() {
    const tendersGrid = document.getElementById('tendersGrid');
    const emptyState = document.getElementById('emptyState');

    if (myPublishedTenders.length === 0) {
        tendersGrid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    tendersGrid.innerHTML = '';
    emptyState.style.display = 'none';

    myPublishedTenders.forEach(tender => {
        const tenderCard = createTenderCard(tender);
        tendersGrid.appendChild(tenderCard);
    });
}

// إنشاء بطاقة مناقصة
function createTenderCard(tender) {
    const card = document.createElement('div');
    card.className = 'tender-card';
    
    const isExpired = tender.status === 'expired';
    const canEdit = !isExpired;
    const canDelete = tender.offersCount === 0;

    card.innerHTML = `
        <div class="tender-header">
            <h3 class="tender-title">${tender.title}</h3>
            <span class="tender-status status-${tender.status}">
                ${tender.status === 'active' ? 'نشطة' : 'منتهية'}
            </span>
        </div>

        <div class="tender-description">
            ${tender.description}
        </div>

        <div class="tender-details">
            <div class="detail-item">
                <span class="detail-label">الميزانية</span>
                <span class="detail-value">${numberWithCommas(tender.budget)} ريال</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">المدة الزمنية</span>
                <span class="detail-value">${tender.duration} يوم</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">تاريخ النشر</span>
                <span class="detail-value">${tender.publishDate}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">آخر موعد</span>
                <span class="detail-value">${tender.deadline}</span>
            </div>
        </div>

        <div class="tender-meta">
            <span class="meta-item">👥 ${tender.offersCount} عروض مقدمة</span>
            <span class="meta-item">📅 ${getDaysRemaining(tender.deadline)}</span>
        </div>

        <div class="tender-actions">
            <button class="btn-edit" onclick="editTender(${tender.id})" 
                ${!canEdit ? 'disabled' : ''}>
                تعديل
            </button>
            <button class="btn-delete" onclick="deleteTender(${tender.id})" 
                ${!canDelete ? 'disabled' : ''}>
                حذف
            </button>
        </div>
    `;

    return card;
}

// تعديل المناقصة
function editTender(tenderId) {
    const tender = myPublishedTenders.find(t => t.id === tenderId);
    if (!tender) return;

    // التحقق من إمكانية التعديل
    if (tender.status === 'expired') {
        alert('❌ لا يمكن تعديل المناقصة بعد انتهاء فترة التقديم');
        return;
    }

    // تعبئة النموذج ببيانات المناقصة
    document.getElementById('editTenderId').value = tender.id;
    document.getElementById('editTenderTitle').value = tender.title;
    document.getElementById('editTenderDescription').value = tender.description;
    document.getElementById('editTenderBudget').value = tender.budget;
    document.getElementById('editTenderDuration').value = tender.duration;

    // فتح نافذة التعديل
    document.getElementById('editTenderModal').style.display = 'block';
}

// حذف المناقصة
function deleteTender(tenderId) {
    const tender = myPublishedTenders.find(t => t.id === tenderId);
    if (!tender) return;

    // التحقق من إمكانية الحذف
    if (tender.offersCount > 0) {
        alert('❌ لا يمكن حذف المناقصة لأن هناك عروضاً مقدمة عليها');
        return;
    }

    if (confirm(`هل أنت متأكد من حذف المناقصة "${tender.title}"؟`)) {
        // حذف المناقصة
        const index = myPublishedTenders.findIndex(t => t.id === tenderId);
        myPublishedTenders.splice(index, 1);
        
        // إعادة عرض القائمة
        displayMyTenders();
        alert('✅ تم حذف المناقصة بنجاح');
    }
}

// معالجة نموذج التعديل
document.getElementById('editTenderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const tenderId = parseInt(document.getElementById('editTenderId').value);
    const tenderIndex = myPublishedTenders.findIndex(t => t.id === tenderId);

    if (tenderIndex !== -1) {
        // تحديث بيانات المناقصة
        myPublishedTenders[tenderIndex].title = document.getElementById('editTenderTitle').value;
        myPublishedTenders[tenderIndex].description = document.getElementById('editTenderDescription').value;
        myPublishedTenders[tenderIndex].budget = document.getElementById('editTenderBudget').value;
        myPublishedTenders[tenderIndex].duration = document.getElementById('editTenderDuration').value;

        // إعادة عرض القائمة
        displayMyTenders();
        alert('✅ تم تعديل المناقصة بنجاح');
    }

    closeEditModal();
});

// دوال مساعدة
function closeEditModal() {
    document.getElementById('editTenderModal').style.display = 'none';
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
    displayMyTenders();

    // إغلاق النافذة المنبثقة عند النقر خارجها
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('editTenderModal');
        if (e.target === modal) {
            closeEditModal();
        }
    });

    // زر تسجيل الخروج
    document.querySelector('.logout-btn').addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
            alert('تم تسجيل الخروج بنجاح');
            // في التطبيق الحقيقي: window.location.href = 'login.html';
        }
    });
});