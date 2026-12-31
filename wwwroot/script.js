



// معالجة نموذج الاتصال (لصفحة index.html)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // محاكاة إرسال الرسالة
        alert('شكراً لك! تم استلام رسالتك وسيتم الرد عليك في أقرب وقت.');
        this.reset();
    });
}

// التنقل السلس بين الأقسام (لصفحة index.html فقط)
document.addEventListener('DOMContentLoaded', function() {
    // عرض المناقصات في الصفحة الرئيسية
    displayTenders();
    
    // التنقل السلس (فقط إذا كنا في الصفحة الرئيسية)
    if (document.querySelector('section#home')) {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
});


// دوال إدارة المناقصات
function displayTendersManagement() {
    const tendersList = document.getElementById('tendersList');
    const emptyState = document.getElementById('emptyState');
    
    if (!tendersList) return;
    
    // الحصول على عوامل التصفية
    const statusFilter = document.getElementById('statusFilter')?.value || '';
    const searchTerm = document.getElementById('searchTenders')?.value.toLowerCase() || '';
    
    // تصفية المناقصات
    let filteredTenders = detailedTendersData.filter(tender => {
        const matchesStatus = !statusFilter || tender.status === statusFilter;
        const matchesSearch = !searchTerm || 
            tender.title.toLowerCase().includes(searchTerm) ||
            tender.description.toLowerCase().includes(searchTerm) ||
            tender.department.toLowerCase().includes(searchTerm);
        
        return matchesStatus && matchesSearch;
    });
    
    // تحديث الإحصائيات
    updateTendersStats(filteredTenders);
    
    // عرض المناقصات أو رسالة عدم وجود بيانات
    if (filteredTenders.length === 0) {
        tendersList.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        tendersList.style.display = 'grid';
        emptyState.style.display = 'none';
        
        tendersList.innerHTML = '';
        filteredTenders.forEach(tender => {
            const tenderCard = createTenderCard(tender);
            tendersList.appendChild(tenderCard);
        });
    }
}

function createTenderCard(tender) {
    const card = document.createElement('div');
    card.className = `tender-management-card ${tender.status}`;
    
    const statusText = getStatusText(tender.status);
    const statusClass = getStatusClass(tender.status);
    
    card.innerHTML = `
        <div class="tender-header">
            <div class="tender-title-section">
                <h3>${tender.title}</h3>
                <div class="tender-meta">
                    <span class="tender-meta-item">📁 ${tender.category}</span>
                    <span class="tender-meta-item">🏢 ${tender.department}</span>
                    <span class="tender-meta-item">💰 ${tender.budget}</span>
                    <span class="tender-meta-item">📅 ${tender.deadline}</span>
                    <span class="status ${statusClass}">${statusText}</span>
                </div>
            </div>
            <div class="tender-actions">
                <button class="btn-primary" onclick="viewTenderDetails(${tender.id})">عرض التفاصيل</button>
            </div>
        </div>
        <div class="tender-description">
            ${tender.description}
        </div>
        <div class="tender-offers">
            <div class="offers-header">
                <span class="offers-count">عدد العروض: ${tender.offers.length}</span>
            </div>
            ${tender.offers.length > 0 ? `
                <div class="offers-list">
                    ${tender.offers.slice(0, 2).map(offer => `
                        <div class="offer-item">
                            <span class="offer-company">${offer.company}</span>
                            <span class="offer-amount">${offer.amount}</span>
                            <span class="offer-date">${offer.date}</span>
                        </div>
                    `).join('')}
                    ${tender.offers.length > 2 ? `
                        <div class="offer-item" style="justify-content: center; background: #e8f4fd; color: #3498db;">
                            + ${tender.offers.length - 2} عروض أخرى
                        </div>
                    ` : ''}
                </div>
            ` : `
                <div class="offer-item" style="justify-content: center; background: #f8d7da; color: #721c24;">
                    لا توجد عروض مقدمة حتى الآن
                </div>
            `}
        </div>
    `;
    
    return card;
}

function viewTenderDetails(tenderId) {
    const tender = detailedTendersData.find(t => t.id === tenderId);
    if (!tender) return;
    
    const modal = document.getElementById('tenderModal');
    const detailsContainer = document.getElementById('tenderDetails');
    
    const statusText = getStatusText(tender.status);
    const statusClass = getStatusClass(tender.status);
    
    detailsContainer.innerHTML = `
        <div class="tender-details-content">
            <div class="detail-section">
                <h3>البيانات الأساسية</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">عنوان المناقصة:</span>
                        <span class="detail-value">${tender.title}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">القسم:</span>
                        <span class="detail-value">${tender.department}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">الفئة:</span>
                        <span class="detail-value">${tender.category}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">الميزانية:</span>
                        <span class="detail-value">${tender.budget}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">تاريخ النشر:</span>
                        <span class="detail-value">${tender.publishDate}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">آخر موعد للتقديم:</span>
                        <span class="detail-value">${tender.deadline}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">الحالة:</span>
                        <span class="detail-value status ${statusClass}">${statusText}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>وصف المناقصة</h3>
                <p class="detail-value">${tender.description}</p>
            </div>
            
            <div class="detail-section">
                <h3>متطلبات المشاركة</h3>
                <ul>
                    ${tender.requirements.map(req => `<li class="detail-value">${req}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h3>العروض المقدمة (${tender.offers.length})</h3>
                ${tender.offers.length > 0 ? `
                    <div class="offers-list">
                        ${tender.offers.map(offer => `
                            <div class="offer-item">
                                <div>
                                    <div class="offer-company">${offer.company}</div>
                                    <div class="offer-date">${offer.date}</div>
                                </div>
                                <div>
                                    <div class="offer-amount">${offer.amount}</div>
                                    <div class="status ${getOfferStatusClass(offer.status)}">${offer.status}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : `
                    <p class="detail-value">لا توجد عروض مقدمة على هذه المناقصة</p>
                `}
            </div>
            
            <div class="detail-section">
                <h3>معلومات الاتصال</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">الشخص المسؤول:</span>
                        <span class="detail-value">${tender.contactPerson}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">البريد الإلكتروني:</span>
                        <span class="detail-value">${tender.contactEmail}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">رقم الهاتف:</span>
                        <span class="detail-value">${tender.contactPhone}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeTenderModal() {
    document.getElementById('tenderModal').style.display = 'none';
}

function updateTendersStats(tenders) {
    const totalTenders = tenders.length;
    const activeTenders = tenders.filter(t => t.status === 'active').length;
    const closedTenders = tenders.filter(t => t.status === 'closed').length;
    const totalOffers = tenders.reduce((sum, tender) => sum + tender.offers.length, 0);
    
    // تحديث عناصر الإحصائيات إذا كانت موجودة
    const totalElement = document.getElementById('totalTenders');
    const activeElement = document.getElementById('activeTenders');
    const closedElement = document.getElementById('closedTenders');
    const offersElement = document.getElementById('totalOffers');
    
    if (totalElement) totalElement.textContent = totalTenders;
    if (activeElement) activeElement.textContent = activeTenders;
    if (closedElement) closedElement.textContent = closedTenders;
    if (offersElement) offersElement.textContent = totalOffers;
}

function filterTenders() {
    displayTendersManagement();
}

function searchTenders() {
    displayTendersManagement();
}

function resetFilters() {
    const statusFilter = document.getElementById('statusFilter');
    const searchInput = document.getElementById('searchTenders');
    
    if (statusFilter) statusFilter.value = '';
    if (searchInput) searchInput.value = '';
    
    displayTendersManagement();
}

function sortTenders() {
    // يمكن إضافة منطق الترتيب هنا إذا لزم الأمر
    displayTendersManagement();
}

// دوال مساعدة
function getStatusText(status) {
    const statusMap = {
        'active': 'نشطة',
        'closed': 'منتهية',
        'draft': 'مسودة'
    };
    return statusMap[status] || status;
}

function getStatusClass(status) {
    const classMap = {
        'active': 'status-active',
        'closed': 'status-closed',
        'draft': 'status-pending'
    };
    return classMap[status] || 'status-pending';
}

function getOfferStatusClass(status) {
    const classMap = {
        'مقبول': 'status-active',
        'مرفوض': 'status-closed',
        'قيد المراجعة': 'status-pending'
    };
    return classMap[status] || 'status-pending';
}

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    // إذا كنا في صفحة إدارة المناقصات، قم بعرضها
    if (document.querySelector('.tenders-management')) {
        displayTendersManagement();
    }
    
    // إغلاق النافذة عند النقر خارجها
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('tenderModal');
        if (e.target === modal) {
            closeTenderModal();
        }
    });
});