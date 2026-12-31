// دوال لوحة تحكم الجهة

// فتح نافذة إنشاء مناقصة جديدة
function openCreateTenderModal() {
    document.getElementById('createTenderModal').style.display = 'block';
}

// إغلاق النافذة المنبثقة
function closeModal() {
    document.getElementById('createTenderModal').style.display = 'none';
}

// إنشاء مناقصة جديدة
function createNewTender() {
    openCreateTenderModal();
}

// عرض مناقصاتي
function viewMyTenders() {
    alert('سيتم توجيهك إلى صفحة "مناقصاتي" (هذه محاكاة)');
}

// عرض التقارير
function viewReports() {
    alert('سيتم توجيهك إلى صفحة التقارير (هذه محاكاة)');
}

// إدارة الملف الشخصي
function manageProfile() {
    alert('سيتم توجيهك إلى إعدادات الحساب (هذه محاكاة)');
}

// معالجة نموذج إنشاء المناقصة
document.getElementById('tenderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const tenderData = {
        title: formData.get('tenderTitle'),
        description: formData.get('tenderDescription'),
        budget: formData.get('tenderBudget'),
        duration: formData.get('tenderDuration'),
        category: formData.get('tenderCategory')
    };
    
    // محاكاة إنشاء المناقصة
    console.log('بيانات المناقصة:', tenderData);
    
    // عرض رسالة نجاح
    alert('تم إنشاء المناقصة بنجاح! سيتم نشرها للشركات المسجلة.');
    
    // إغلاق النافذة وإعادة تعيين النموذج
    closeModal();
    this.reset();
    
    // محاكاة تحديث البيانات
    setTimeout(() => {
        addNewTenderToUI(tenderData);
    }, 1000);
});

// إضافة المناقصة الجديدة إلى الواجهة (محاكاة)
function addNewTenderToUI(tenderData) {
    const tendersList = document.querySelector('.tenders-list');
    
    const newTender = document.createElement('div');
    newTender.className = 'tender-item';
    newTender.innerHTML = `
        <div class="tender-header">
            <h4>${tenderData.title}</h4>
            <span class="status active">نشطة</span>
        </div>
        <div class="tender-details">
            <span class="detail">💰 ${numberWithCommas(tenderData.budget)} ريال</span>
            <span class="detail">📅 تنتهي بعد ${tenderData.duration} يوم</span>
            <span class="detail">👥 0 عروض</span>
        </div>
    `;
    
    // إضافة المناقصة الجديدة في بداية القائمة
    tendersList.insertBefore(newTender, tendersList.firstChild);
    
    // تحديث الإحصائيات (محاكاة)
    updateStats();
}

// تحديث الإحصائيات (محاكاة)
function updateStats() {
    const activeTendersElement = document.querySelector('.stat-card:nth-child(1) .stat-number');
    const currentCount = parseInt(activeTendersElement.textContent);
    activeTendersElement.textContent = currentCount + 1;
}

// دالة مساعدة لتنسيق الأرقام
function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// إضافة تفاعلية للروابط في الشريط الجانبي
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل الروابط في الشريط الجانبي
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.parentElement.classList.contains('create-tender')) {
                e.preventDefault();
                createNewTender();
                return;
            }
            
            // إزالة النشاط من جميع الروابط
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            // إضافة النشاط للرابط المحدد
            this.parentElement.classList.add('active');
            
            // محاكاة تغيير المحتوى حسب الرابط المحدد
            const linkText = this.querySelector('.nav-text').textContent;
            if (linkText === 'الصفحة الرئيسية') {
                document.querySelector('.main-content').style.display = 'block';
            } else if (linkText === 'مناقصاتي') {
                alert('سيتم تحميل صفحة "مناقصاتي" (هذه محاكاة)');
            }
        });
    });
    
    // تفعيل زر تسجيل الخروج
    document.querySelector('.logout-btn').addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
            alert('تم تسجيل الخروج بنجاح');
            // في التطبيق الحقيقي: window.location.href = 'login.html';
        }
    });
    
    // إغلاق النافذة المنبثقة عند النقر خارجها
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('createTenderModal');
        if (e.target === modal) {
            closeModal();
        }
    });
});

// إضافة تأثيرات تحميل الصفحة
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// دوال إنشاء المناقصة الجديدة

// معالجة نموذج إنشاء المناقصة
document.getElementById('createTenderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // جمع بيانات النموذج
    const formData = new FormData(this);
    const tenderData = {
        title: formData.get('tenderTitle'),
        description: formData.get('tenderDescription'),
        category: formData.get('tenderCategory'),
        department: formData.get('tenderDepartment'),
        budget: formData.get('tenderBudget'),
        duration: formData.get('tenderDuration'),
        deadline: formData.get('tenderDeadline'),
        requirements: Array.from(formData.getAll('requirements')),
        specialRequirements: formData.get('specialRequirements'),
        evaluationCriteria: formData.get('evaluationCriteria'),
        contactPerson: formData.get('contactPerson'),
        contactPosition: formData.get('contactPosition'),
        contactEmail: formData.get('contactEmail'),
        contactPhone: formData.get('contactPhone'),
        status: 'active',
        publishDate: new Date().toISOString().split('T')[0],
        offersCount: 0
    };
    
    // التحقق من صحة البيانات
    if (!validateTenderForm(tenderData)) {
        return;
    }
    
    // محاكاة إنشاء المناقصة
    createNewTender(tenderData);
});

// التحقق من صحة النموذج
function validateTenderForm(data) {
    // التحقق من تاريخ الانتهاء
    const deadline = new Date(data.deadline);
    const today = new Date();
    
    if (deadline <= today) {
        alert('❌ يجب أن يكون تاريخ الانتهاء في المستقبل');
        return false;
    }
    
    // التحقق من الميزانية
    if (data.budget <= 0) {
        alert('❌ يجب أن تكون الميزانية أكبر من صفر');
        return false;
    }
    
    // التحقق من المدة
    if (data.duration <= 0) {
        alert('❌ يجب أن تكون المدة أكبر من صفر');
        return false;
    }
    
    return true;
}

// إنشاء المناقصة الجديدة
function createNewTender(tenderData) {
    // محاكاة حفظ البيانات (في التطبيق الحقيقي سيتم إرسالها للخادم)
    console.log('بيانات المناقصة الجديدة:', tenderData);
    
    // إضافة معرف فريد للمناقصة
    tenderData.id = Date.now();
    
    // عرض رسالة النجاح
    showConfirmationModal(tenderData.title);
}

// عرض نافذة التأكيد
function showConfirmationModal(tenderTitle) {
    document.getElementById('confirmationMessage').textContent = 
        `تم إنشاء المناقصة "${tenderTitle}" بنجاح وسيتم نشرها للشركات المسجلة في النظام`;
    document.getElementById('confirmationModal').style.display = 'block';
}

// إلغاء الإنشاء
function cancelCreation() {
    if (confirm('هل تريد إلغاء إنشاء المناقصة؟ سيتم فقدان جميع البيانات المدخلة.')) {
        window.location.href = 'my-tenders.html';
    }
}

// حفظ كمسودة
function saveAsDraft() {
    const formData = new FormData(document.getElementById('createTenderForm'));
    const draftData = {
        title: formData.get('tenderTitle'),
        description: formData.get('tenderDescription'),
        category: formData.get('tenderCategory'),
        budget: formData.get('tenderBudget'),
        duration: formData.get('tenderDuration'),
        status: 'draft',
        savedAt: new Date().toLocaleString('ar-SA')
    };
    
    // محاكاة حفظ المسودة
    console.log('حفظ كمسودة:', draftData);
    alert('✅ تم حفظ المناقصة كمسودة');
}

// التوجيه إلى صفحة المناقصات
function redirectToMyTenders() {
    window.location.href = 'my-tenders.html';
}

// إنشاء مناقصة أخرى
function createAnotherTender() {
    document.getElementById('confirmationModal').style.display = 'none';
    document.getElementById('createTenderForm').reset();
    
    // التمرير إلى أعلى الصفحة
    window.scrollTo(0, 0);
}

// تعبئة تاريخ الانتهاء تلقائياً بناءً على المدة
document.getElementById('tenderDuration').addEventListener('change', function() {
    const duration = parseInt(this.value);
    if (duration && !isNaN(duration)) {
        const today = new Date();
        const deadline = new Date(today.setDate(today.getDate() + duration));
        const formattedDate = deadline.toISOString().split('T')[0];
        document.getElementById('tenderDeadline').value = formattedDate;
    }
});

// إعداد الحد الأدنى لتاريخ الانتهاء (اليوم)
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('tenderDeadline').min = today;
    
    // زر تسجيل الخروج
    document.querySelector('.logout-btn').addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
            alert('تم تسجيل الخروج بنجاح');
            window.location.href = 'login.html';
        }
    });
    
    // إغلاق النافذة المنبثقة عند النقر خارجها
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('confirmationModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});