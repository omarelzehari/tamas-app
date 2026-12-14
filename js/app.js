(function () {
  "use strict";

  var STORAGE_BOOKINGS = "tamas_football_bookings_v2";
  var STORAGE_COURTS = "tamas_football_courts_v2";
  var STORAGE_BOOKING_CODE_COUNTER = "tamas_booking_code_counter";
  var STORAGE_BOOKING_CODES_MIGRATED = "tamas_booking_codes_migrated_v1";
  var STORAGE_BOOKING_CODE_MAP = "tamas_booking_code_map_v1";
  var STORAGE_COURT_CODE_COUNTER = "tamas_court_code_counter";

  var TEXT = {
    navHome: "الرئيسية",
    navTeam: "فريق العمل",
    navAdminLogin: "دخول الإدارة",
    navDashboard: "لوحة التحكم",
    heroTag: "حجز الملاعب بسهولة",
    heroTitleStart: "احجز ",
    heroTitleAccent: "ملعب كرة القدم",
    heroTitleEnd: " في ثوانٍ",
    heroDesc: "تابع جداول الملاعب والأوقات المتاحة ونظّم مباريات الفرق من خلال منصة واحدة سريعة وواضحة.",
    heroBtnAdmin: "الدخول إلى لوحة الإدارة",
    heroBtnTeam: "تعرّف على فريق العمل",
    heroOverviewTitle: "ملخص الملاعب",
    metricCourtsLabel: "إجمالي الملاعب",
    metricActiveLabel: "الملاعب المتاحة",
    metricBookingsLabel: "إجمالي الحجوزات",
    availableCourtsHeading: "ملاعب كرة القدم",
    courtSizeLabel: "السعة",
    courtSurfaceLabel: "نوع الأرضية",
    courtRateLabel: "سعر الساعة",
    bookThisCourt: "الدخول إلى لوحة الإدارة",
    statusActive: "متاح",
    statusMaintenance: "صيانة",
    statusConfirmed: "مؤكد",
    statusPending: "قيد الانتظار",
    statusCancelled: "ملغي",
    statusNoShow: "لم يحضر",
    memberPlaceholderBio: "معلومات عن الدور والمسؤوليات.",
    tabBookings: "إدارة الحجوزات",
    tabCourts: "إدارة الملاعب",
    btnSeedDemo: "استعادة البيانات التجريبية",
    btnClearAll: "مسح الحجوزات",
    btnLogout: "الخروج من الإدارة",
    statTotalBookings: "إجمالي الحجوزات",
    statConfirmed: "الحجوزات المؤكدة",
    statPending: "قيد الانتظار",
    statRevenue: "الإيرادات (جنيه)",
    formAddBooking: "إضافة حجز جديد",
    formUpdateBooking: "تعديل الحجز",
    badgeNew: "جديد",
    badgeEditing: "تعديل",
    lblCustomerName: "اسم العميل أو الفريق *",
    phCustomerName: "مثال: فريق النجوم",
    lblPhone: "رقم الهاتف *",
    phPhone: "مثال: 01012345678",
    lblCourt: "الملعب *",
    lblStatus: "حالة الحجز *",
    lblDate: "التاريخ *",
    lblDuration: "المدة *",
    lblPrice: "السعر (جنيه)",
    lblNotes: "ملاحظات",
    phNotes: "ملاحظات إضافية",
    btnSaveBooking: "حفظ الحجز",
    btnUpdateBooking: "تحديث الحجز",
    btnCancelUpdate: "إلغاء التعديل",
    scheduleHeading: "جدول الحجوزات",
    lblSearch: "بحث",
    phSearch: "ابحث برقم الحجز أو العميل أو الهاتف أو الملاحظات",
    lblFilterCourt: "الملعب",
    optAllCourts: "جميع الملاعب",
    lblFilterStatus: "الحالة",
    optAllStatuses: "كل الحالات",
    lblFilterDate: "التاريخ",
    btnReset: "إعادة ضبط",
    btnClearFilters: "مسح الفلاتر",
    thId: "الكود",
    thCustomer: "العميل / الهاتف",
    thCourt: "الملعب",
    thDateTime: "التاريخ والوقت",
    thDuration: "المدة",
    thPrice: "السعر",
    thStatus: "الحالة",
    thActions: "الإجراءات",
    btnNewBooking: "حجز جديد",
    btnClose: "إغلاق",
    bookingTimeLabel: "الوقت المحدد:",
    bookingDayLabel: "يوم",
    tomorrow: "عرض غدًا",
    todayHours: "عرض مواعيد اليوم",
    slotAvailable: "متاح",
    slotSelected: "محدد",
    slotBooked: "محجوز",
    slotPast: "مضى",
    slotClosed: "بعد الإغلاق",
    slotLegend: "دليل الأوقات",
    phoneError: "أدخل رقم هاتف مصريًا مكوّنًا من 11 رقمًا ويبدأ بـ 010 أو 011 أو 012 أو 015.",
    fieldRequired: "هذا الحقل مطلوب.",
    conflictSameCourt: "هذا الوقت يتعارض مع حجز آخر في الملعب نفسه.",
    conflictMaintenance: "الملعب المحدد قيد الصيانة.",
    alertBookingDeleted: "تم حذف الحجز.",
    confirmDeleteBooking: "هل تريد حذف هذا الحجز؟",
    confirmDeleteCourt: "هل تريد حذف هذا الملعب؟",
    confirmClear: "سيتم حذف جميع الحجوزات، ولن تتأثر بيانات الملاعب. هل تريد المتابعة؟",
    confirmRestore: "سيتم استبدال بيانات الملاعب والحجوزات الحالية بالبيانات التجريبية. هل تريد المتابعة؟",
    confirmAction: "تأكيد الإجراء",
    confirmYes: "تأكيد",
    confirmNo: "إلغاء",
    undo: "تراجع",
    undoBookingDelete: "تم حذف الحجز.",
    alertBookingRestored: "تمت استعادة الحجز.",
    statsCaptionTotal: "تشمل جميع الحالات",
    statsCaptionConfirmed: "تظهر في الإيرادات",
    statsCaptionPending: "بانتظار التأكيد",
    statsCaptionRevenue: "للحجوزات المؤكدة فقط",
    emptyBookingsTitle: "لا توجد حجوزات هنا",
    emptyBookingsHint: "أضف حجزًا جديدًا أو غيّر عوامل التصفية.",
    emptyResetFilters: "إعادة ضبط عوامل التصفية",
    emptyCourtsTitle: "لا توجد ملاعب بعد",
    emptyResetCourts: "مسح البحث",
    btnNewCourt: "ملعب جديد",
    dateEcho: "يوم التشغيل:",
    btnEdit: "تعديل",
    btnDelete: "حذف",
    emptyBookings: "لا توجد حجوزات مطابقة لمعايير البحث.",
    formAddCourt: "إضافة ملعب جديد",
    formUpdateCourt: "تعديل بيانات الملعب",
    lblCourtName: "اسم الملعب *",
    phCourtName: "مثال: الملعب الخامس (خماسي)",
    lblCourtFormat: "حجم الملعب *",
    lblCourtSurface: "نوع الأرضية *",
    lblCourtRate: "سعر الساعة (جنيه) *",
    lblCourtStatus: "حالة الملعب *",
    btnSaveCourt: "حفظ الملعب",
    btnUpdateCourt: "حفظ التعديلات",
    courtsListHeading: "قائمة الملاعب",
    lblSearchCourt: "البحث في الملاعب",
    phSearchCourt: "ابحث بالكود أو الاسم أو حجم الملعب أو الأرضية",
    thCourtId: "الكود",
    thCourtName: "اسم الملعب",
    thCourtFormat: "حجم الملعب",
    thCourtSurface: "نوع الأرضية",
    thCourtRate: "سعر الساعة",
    emptyCourts: "أضف ملعبك الأول لبدء تنظيم الحجوزات.",
    egp: "ج.م",
    availabilityLabel: "الأوقات المتاحة",
    noAvailableHours: "لا توجد أوقات متاحة لهذا اليوم.",
    noSlotsDay: "لا توجد أوقات متاحة في هذا اليوم.",
    firstAvailableDay: "عرض أول يوم متاح",
    selectCourtDate: "اختر الملعب والتاريخ لعرض الأوقات المتاحة.",
    pastDateBooking: "لا يمكن إضافة حجز بتاريخ سابق.",
    pastTimeBooking: "لا يمكن إضافة حجز بوقت سابق.",
    alertRequired: "يرجى إدخال جميع الحقول المطلوبة بشكل صحيح.",
    alertBookingAdded: "تمت إضافة الحجز بنجاح.",
    alertBookingUpdated: "تم تحديث الحجز بنجاح.",
    alertBookingDeleted: "تم حذف الحجز.",
    alertCourtAdded: "تمت إضافة الملعب بنجاح.",
    alertCourtUpdated: "تم تحديث بيانات الملعب بنجاح.",
    alertCourtDeleted: "تم حذف الملعب.",
    alertCourtInUse: "لا يمكن حذف الملعب لوجود حجوزات مرتبطة به.",
    alertCourtMaintenance: "تم تحويل الملعب إلى صيانة.",
    alertCourtRestored: "تمت استعادة الملعب.",
    alertDemoLoaded: "تمت استعادة البيانات التجريبية للملاعب والحجوزات.",
    alertCleared: "تم مسح جميع الحجوزات."
  };

  /* Shared formatting, booking, and dialog helpers. */
  var SharedHelpers = {
    formatNumber: function (value) {
      return Number(value || 0).toLocaleString("ar-EG-u-nu-latn");
    },

    dateFromISO: function (value) {
      var date = new Date(value);
      return Number.isNaN(date.getTime()) ? null : date;
    },

    dateFromISODate: function (value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
      var parts = value.split("-").map(Number);
      var date = new Date(parts[0], parts[1] - 1, parts[2], 12);
      return date.getFullYear() === parts[0] &&
        date.getMonth() === parts[1] - 1 &&
        date.getDate() === parts[2] ? date : null;
    },

    dateKey: function (date) {
      return date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0");
    },

    formatDate: function (dateValue) {
      var date = this.dateFromISODate(dateValue);
      return date ? new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      }).format(date) : dateValue;
    },

    formatBookingDate: function (dateValue) {
      var date = this.dateFromISODate(dateValue);
      if (!date) return "";
      var parts = [
        new Intl.DateTimeFormat("ar-EG-u-nu-latn", { weekday: "long" }).format(date),
        new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
          day: "numeric", month: "long"
        }).format(date)
      ];
      if (date.getFullYear() !== new Date().getFullYear()) {
        parts.push(new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
          year: "numeric"
        }).format(date));
      }
      return parts.join(" ");
    },

    // 
    formatTime: function (value) {
      var date;
      if (/^\d{2}:\d{2}$/.test(value || "")) {
        var parts = value.split(":").map(Number);
        date = new Date(2000, 0, 1, parts[0], parts[1]);
      } else {
        date = this.dateFromISO(value);
      }
      return date ? new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
        hour: "numeric", minute: "2-digit", hour12: true
      }).format(date) : "";
    },

    operatingDate: function (startAt) {
      var date = this.dateFromISO(startAt);
      if (!date) return "";
      if (date.getHours() < 3) date.setDate(date.getDate() - 1);
      return this.dateKey(date);
    },

    startAtForSlot: function (operatingDate, time) {
      var date = this.dateFromISODate(operatingDate);
      if (!date || !/^(?:[01]\d|2[0-3]):00$/.test(time || "")) return "";
      var hour = Number(time.slice(0, 2));
      if (hour < 3) date.setDate(date.getDate() + 1);
      date.setHours(hour, 0, 0, 0);
      return date.toISOString();
    },

    legacyStartAt: function (dateValue, timeValue) {
      var date = this.dateFromISODate(dateValue);
      if (!date || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(timeValue || "")) return "";
      var parts = timeValue.split(":").map(Number);
      if (parts[0] < 3) date.setDate(date.getDate() + 1);
      date.setHours(parts[0], parts[1], 0, 0);
      return date.toISOString();
    },

    bookingStartAt: function (booking) {
      return booking.startAt || this.legacyStartAt(booking.date, booking.startTime);
    },

    bookingDuration: function (booking) {
      return Number(booking.duration) || 1;
    },

    formatTimeRange: function (startAt, duration) {
      var start = this.dateFromISO(startAt);
      if (!start) return "";
      var end = new Date(start.getTime() + Number(duration) * 60 * 60 * 1000);
      return "من " + this.formatTime(startAt) + " إلى " + this.formatTime(end.toISOString());
    },

    formatDuration: function (duration) {
      var value = Number(duration);
      if (value === 1) return "ساعة";
      if (value === 2) return "ساعتان";
      return this.formatNumber(value) + " ساعات";
    },

    formatRecordCount: function (count) {
      if (count === 0) return "مفيش حجوزات";
      if (count === 1) return "حجز واحد";
      if (count === 2) return "حجزين";
      if (count >= 3 && count <= 10) return this.formatNumber(count) + " حجوزات";
      return this.formatNumber(count) + " حجز";
    },

    overlaps: function (first, second) {
      var firstStart = this.dateFromISO(first.startAt);
      var secondStart = this.dateFromISO(second.startAt);
      if (!firstStart || !secondStart) return false;
      var firstEnd = firstStart.getTime() + this.bookingDuration(first) * 3600000;
      var secondEnd = secondStart.getTime() + this.bookingDuration(second) * 3600000;
      return firstStart.getTime() < secondEnd && firstEnd > secondStart.getTime();
    },

    normalizePhone: function (value) {
      return String(value || "").replace(/[٠-٩۰-۹]/g, function (digit) {
        return String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(digit) % 10);
      }).replace(/\D/g, "");
    },

    confirm: function (message) {
      var dialog = document.getElementById("confirm-dialog");
      var messageNode = document.getElementById("confirm-message");
      if (!dialog || !messageNode || typeof dialog.showModal !== "function") {
        return Promise.resolve(window.confirm(message));
      }
      messageNode.textContent = message;
      dialog.showModal();
      document.getElementById("confirm-cancel").focus();
      return new Promise(function (resolve) {
        dialog.addEventListener("close", function onClose() {
          dialog.removeEventListener("close", onClose);
          resolve(dialog.returnValue === "confirm");
        }, { once: true });
      });
    },

    toast: function (message, actionLabel, action) {
      var toast = document.getElementById("app-toast");
      var messageNode = document.getElementById("toast-message");
      var actionButton = document.getElementById("toast-action");
      if (!toast || !messageNode || !actionButton) return;
      window.clearTimeout(this.toastTimer);
      messageNode.textContent = message;
      actionButton.classList.toggle("hidden", !actionLabel);
      actionButton.textContent = actionLabel || "";
      actionButton.onclick = action || null;
      toast.classList.remove("hidden");
      this.toastTimer = window.setTimeout(function () {
        toast.classList.add("hidden");
        actionButton.onclick = null;
      }, actionLabel ? 5000 : 3000);
    }
  };

  var TEAM_MEMBERS = [
    { initials: "1", name: "عمر رضا السيد سعيد", role: "بروجكت ليدر" },
    { initials: "2", name: "عمر أحمد اسماعيل", role: "فرونت ايند" },
    { initials: "3", name: "علي", role: "مصمم واجهات وتجربة مستخدم" },
    { initials: "4", name: "علي", role: "إدارة العمليات ومنطق الملاعب" },
    { initials: "5", name: "عبد الله", role: "برمجة نظام الحجوزات والجداول" },
    { initials: "6", name: "عبد الله", role: "ضمان الجودة والاختبار" },
    { initials: "7", name: "عزازي", role: "المحتوى والتعريب" }
  ];

  var TamasApp = {
    /* SHARED HEADER */
    NAV: [
      { page: "home", href: "index.html", label: "الرئيسية" },
      { page: "team", href: "team.html", label: "التيم" },
      { page: "login", href: "login.html", label: "سجل كـ أدمن" },
      { page: "admin", href: "admin.html", label: "لوحة التحكم" }
    ],

    courts: [],
    bookings: [],
    bookingDialogReturnFocus: null,
    courtDialogReturnFocus: null,
    bookingDateChip: "all",
    headerPreviousBodyOverflow: "",

    renderSiteHeader: function () {
      var header = document.getElementById("site-header");
      if (!header) return;
      var page = document.body.dataset.page;
      var loggedIn = localStorage.getItem("tamas_admin_session") === "active";
      var isAdmin = page === "admin";
      var navItems = isAdmin ? [] : this.NAV.slice(0, 2).concat(
        this.NAV[loggedIn ? 3 : 2]
      );
      var navMarkup = navItems.map(function (item) {
        var current = item.page === page ||
          (page === "login" && loggedIn && item.page === "admin");
        var loginAction = item.page === "login" && !loggedIn ? " data-login-link" : "";
        var className = "nav-link" +
          (item === this.NAV[2] || item === this.NAV[3] ? " nav-login" : "") +
          (current ? " active" : "");
        return '<a class="' + className + '" href="' + item.href + '"' +
          (current ? ' aria-current="page"' : "") + loginAction + ">" +
          this.escapeHtml(item.label) + "</a>";
      }, this).join("");
      var accountMarkup = isAdmin
        ? '<div class="header-account" data-header-account>' +
          '<span class="header-account-email" dir="auto">' +
          this.escapeHtml(localStorage.getItem("tamas_admin_name") || "") + "</span>" +
          '<div class="header-tools">' +
          '<span class="header-tools-label">أدوات العرض</span>' +
          '<button type="button" class="header-tools-toggle" data-action="toggle-tools" ' +
          'aria-expanded="false" aria-controls="header-tools-panel">أدوات العرض</button>' +
          '<div id="header-tools-panel" class="header-tools-panel">' +
          '<button type="button" class="btn btn-destructive" data-action="restore-demo">استعادة البيانات التجريبية</button>' +
          '<button type="button" class="btn btn-destructive" data-action="clear-bookings">مسح الحجوزات</button>' +
          "</div></div>" +
          '<button type="button" class="btn btn-secondary header-logout" data-action="logout">تسجيل الخروج</button>' +
          "</div>"
        : "";
      var brandMarkup = isAdmin
        ? '<div class="brand">' +
          '<img src="assets/img/logo.svg" alt="شعار تمـاس" width="40" height="40">' +
          '<span class="brand-title">تمـاس</span></div>'
        : '<a href="index.html" class="brand" aria-label="تمـاس - الرئيسية">' +
          '<img src="assets/img/logo.svg" alt="شعار تمـاس" width="40" height="40">' +
          '<span class="brand-title">تمـاس</span></a>';
      var menuMarkup = isAdmin
        ? '<div id="primary-nav" class="main-nav admin-menu" role="group" aria-label="حساب الإدارة">' +
          accountMarkup + "</div>"
        : '<nav id="primary-nav" class="main-nav" aria-label="التنقل الرئيسي">' +
          navMarkup + "</nav>";
      header.innerHTML =
        '<div class="container header-inner">' +
        brandMarkup +
        '<button type="button" id="site-menu-toggle" class="menu-toggle" data-action="toggle-menu" ' +
        'aria-label="القائمة" aria-expanded="false" aria-controls="primary-nav">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path class="menu-icon-lines" d="M4 6h16M4 12h16M4 18h16"/>' +
        '<path class="menu-icon-cross" d="m6 6 12 12M18 6 6 18"/></svg></button>' +
        menuMarkup + "</div>";
    },

    closeSiteMenu: function (restoreFocus) {
      var header = document.getElementById("site-header");
      var toggle = document.getElementById("site-menu-toggle");
      var nav = document.getElementById("primary-nav");
      var toolsToggle = header && header.querySelector('[data-action="toggle-tools"]');
      var toolsPanel = document.getElementById("header-tools-panel");
      if (toggle && nav) {
        var wasOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("menu-open");
        if (wasOpen) {
          document.body.style.overflow = this.headerPreviousBodyOverflow;
          this.headerPreviousBodyOverflow = "";
        }
      }
      if (toolsToggle && toolsPanel) {
        toolsToggle.setAttribute("aria-expanded", "false");
        toolsPanel.classList.remove("open");
      }
      if (restoreFocus && toggle) toggle.focus();
    },

    openSiteMenu: function () {
      var toggle = document.getElementById("site-menu-toggle");
      var nav = document.getElementById("primary-nav");
      if (!toggle || !nav) return;
      toggle.setAttribute("aria-expanded", "true");
      nav.classList.add("menu-open");
      this.headerPreviousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      var firstItem = Array.prototype.slice.call(
        nav.querySelectorAll("a[href], button:not([disabled])")
      ).filter(function (element) { return element.getClientRects().length > 0; })[0];
      if (firstItem) firstItem.focus();
    },

    t: function (key) {
      return TEXT[key] || key;
    },

    getTodayISO: function () {
      return SharedHelpers.dateKey(new Date());
    },

    getOperatingTodayISO: function () {
      var today = new Date();
      if (today.getHours() < 3) today.setDate(today.getDate() - 1);
      return SharedHelpers.dateKey(today);
    },

    getOperatingDateForSelection: function (selectedDate) {
      return selectedDate;
    },

    isValidDate: function (value) {
      return Boolean(SharedHelpers.dateFromISODate(value));
    },

    getDayName: function (dateValue) {
      if (!this.isValidDate(dateValue)) return "";
      var date = SharedHelpers.dateFromISODate(dateValue);
      return new Intl.DateTimeFormat("ar-EG-u-nu-latn", { weekday: "long" }).format(date);
    },

    formatDate: function (dateValue) {
      return SharedHelpers.formatDate(dateValue);
    },

    formatNumber: function (value) {
      return SharedHelpers.formatNumber(value);
    },

    formatTime: function (timeValue) {
      return SharedHelpers.formatTime(timeValue);
    },

    updateBookingTimeLabel: function () {
      var timeInput = document.getElementById("start-time");
      var label = document.getElementById("booking-time-display");
      var date = document.getElementById("booking-date");
      var duration = Number(document.getElementById("duration-hours").value);
      if (timeInput && label) {
        var operatingDate = this.getOperatingDateForSelection(date.value);
        var startAt = SharedHelpers.startAtForSlot(operatingDate, timeInput.value);
        label.textContent = startAt
          ? this.t("bookingTimeLabel") + " " + SharedHelpers.formatTimeRange(startAt, duration)
          : "";
      }
    },

    formatDigits: function (value) {
      return String(value);
    },

    formatCourtFormat: function (format) {
      var formats = {
        "5v5": "خماسي 5×5",
        "6v6": "سداسي 6×6",
        "7v7": "سباعي 7×7",
        "11v11": "11 لاعبًا",
        Other: "أخرى"
      };
      return formats[format] || format;
    },

    formatCourtSurface: function (surface) {
      return surface === "Other" || surface === "أخرى" ? "أخرى" : surface;
    },

    escapeHtml: function (value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },

    generateId: function (prefix, items) {
      var counterKey = STORAGE_COURT_CODE_COUNTER;
      var counter = Number(localStorage.getItem(counterKey));
      var max = items.reduce(function (highest, item) {
        var match = /^ملعب-(\d+)$/.exec(item.id || "");
        return match ? Math.max(highest, Number(match[1])) : highest;
      }, 0);
      if (!Number.isSafeInteger(counter) || counter < 1) counter = max + 1;
      var id = prefix + "-" + String(counter).padStart(2, "0");
      while (items.some(function (item) { return item.id === id; })) {
        counter += 1;
        id = prefix + "-" + String(counter).padStart(2, "0");
      }
      localStorage.setItem(counterKey, String(counter + 1));
      return id;
    },

    generateBookingCode: function () {
      var storedCounter = Number(localStorage.getItem(STORAGE_BOOKING_CODE_COUNTER));
      var counter = Number.isSafeInteger(storedCounter) && storedCounter >= 1001
        ? storedCounter : 1001;
      var id;
      id = "حجز-" + String(counter);
      while (this.bookings.some(function (booking) { return booking.id === id; })) {
        counter += 1;
        id = "حجز-" + String(counter);
      }
      localStorage.setItem(STORAGE_BOOKING_CODE_COUNTER, String(counter + 1));
      return id;
    },

    getDefaultCourts: function () {
      return [
        { id: "COURT-01", name: "الكابيتانو", format: "5v5", surface: "عشب صناعي احترافي", rate: 200, status: "Active" },
        { id: "COURT-02", name: "كامب نو", format: "5v5", surface: "عشب هجين", rate: 200, status: "Active" },
        { id: "COURT-03", name: "البرنابيو", format: "7v7", surface: "عشب صناعي احترافي", rate: 200, status: "Active" },
        { id: "COURT-04", name: "شباب الإسماعيلية", format: "11v11", surface: "نجيل طبيعي", rate: 200, status: "Maintenance" }
      ];
    },

    getDefaultBookings: function () {
      var activeCourts = this.courts.filter(function (court) {
        return court.status === "Active";
      });
      var people = [
        { name: "عمر رضا", phone: "01000000001", duration: 2, status: "Confirmed" },
        { name: "فريق النجوم", phone: "01000000002", duration: 1, status: "Pending" },
        { name: "عمار عطية", phone: "01000000003", duration: 1, status: "Confirmed" },
        { name: "فريق الأبطال", phone: "01000000004", duration: 1, status: "Cancelled" }
      ];
      var bookings = [];
      var now = Date.now();
      var today = SharedHelpers.dateFromISODate(this.getTodayISO());
      var baseDate = new Date(today.getTime());
      if (new Date().getHours() < 3) baseDate.setDate(baseDate.getDate() - 1);
      var slotTimes = ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00",
        "21:00", "22:00", "23:00", "00:00", "01:00", "02:00"];

      people.forEach(function (person, index) {
        var court = activeCourts[index % activeCourts.length];
        if (!court) return;
        var selectedStart = "";
        for (var dayOffset = 0; dayOffset < 8 && !selectedStart; dayOffset += 1) {
          var operatingDate = new Date(baseDate.getTime());
          operatingDate.setDate(operatingDate.getDate() + dayOffset);
          var dateKey = SharedHelpers.dateKey(operatingDate);
          for (var timeIndex = 0; timeIndex < slotTimes.length; timeIndex += 1) {
            var candidateStart = SharedHelpers.startAtForSlot(dateKey, slotTimes[timeIndex]);
            var candidate = {
              startAt: candidateStart,
              duration: person.duration,
              courtId: court.id
            };
            if (new Date(candidateStart).getTime() <= now + 3600000) continue;
            if (bookings.some(function (booking) {
              return booking.courtId === candidate.courtId &&
                booking.status !== "Cancelled" && SharedHelpers.overlaps(booking, candidate);
            })) continue;
            selectedStart = candidateStart;
            break;
          }
        }
        if (selectedStart) {
          bookings.push({
            id: this.generateBookingCode(),
            customerName: person.name,
            phone: person.phone,
            courtId: court.id,
            startAt: selectedStart,
            duration: person.duration,
            price: Number(court.rate) * person.duration,
            priceAtBooking: Number(court.rate) * person.duration,
            createdAt: new Date().toISOString(),
            status: person.status,
            notes: ""
          });
        }
      }, this);
      return bookings;
    },

    saveData: function () {
      this.bookings.sort(function (a, b) {
        var first = SharedHelpers.dateFromISO(SharedHelpers.bookingStartAt(a));
        var second = SharedHelpers.dateFromISO(SharedHelpers.bookingStartAt(b));
        return (first ? first.getTime() : Number.MAX_SAFE_INTEGER) -
          (second ? second.getTime() : Number.MAX_SAFE_INTEGER);
      });
      localStorage.setItem(STORAGE_COURTS, JSON.stringify(this.courts));
      localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(this.bookings));
    },

    loadData: function () {
      var rawCourts = localStorage.getItem(STORAGE_COURTS);
      var rawBookings = localStorage.getItem(STORAGE_BOOKINGS);
      try {
        this.courts = rawCourts ? JSON.parse(rawCourts) : this.getDefaultCourts();
        if (!Array.isArray(this.courts)) throw new Error("بيانات الملاعب غير صالحة");
      } catch (error) {
        console.error("تعذر قراءة بيانات الملاعب المحفوظة.", error);
        this.courts = this.getDefaultCourts();
      }

      try {
        this.bookings = rawBookings ? JSON.parse(rawBookings) :
          (rawCourts ? [] : this.getDefaultBookings());
        if (!Array.isArray(this.bookings)) throw new Error("بيانات الحجوزات غير صالحة");
      } catch (error) {
        console.error("تعذر قراءة بيانات الحجوزات المحفوظة.", error);
        this.bookings = [];
      }

      var courtIdMap = {};
      var defaultCourts = {
        "01": { name: "الملعب الأحمر", format: "5v5", surface: "عشب صناعي احترافي" },
        "02": { name: "كامب نو", format: "5v5", surface: "عشب هجين" },
        "03": { name: "البرنابيو", format: "7v7", surface: "عشب صناعي احترافي" },
        "04": { name: "شباب الإسماعيلية", format: "11v11", surface: "نجيل طبيعي" }
      };
      this.courts.forEach(function (court) {
        var oldId = court.id;
        var oldCode = /^(?:CRT-|ملعب-)(\d+)$/.exec(oldId || "");
        if (oldCode) {
          var suffix = oldCode[1].padStart(2, "0");
          court.id = "ملعب-" + suffix;
          courtIdMap[oldId] = court.id;
          if (defaultCourts[oldCode[1].padStart(2, "0")]) {
            court.name = defaultCourts[suffix].name;
            court.format = defaultCourts[suffix].format;
            court.surface = defaultCourts[suffix].surface;
            court.rate = 200;
          }
        } else {
          var generatedId = this.generateId("ملعب", this.courts.filter(function (item) {
            return item !== court;
          }));
          courtIdMap[oldId] = generatedId;
          court.id = generatedId;
        }
      }, this);
      var bookingCodeMap = [];
      var legacyBookingIds = [];
      this.bookings.forEach(function (booking, index) {
        legacyBookingIds.push(booking.id);
        if (/^BK-\d+$/.test(booking.id)) {
          booking.id = "حجز-" + booking.id.slice(3);
          var sampleBookings = {
            "1001": { name: "عمر رضا", phone: "01000000001" },
            "1002": { name: "فريق النجوم", phone: "01000000002" },
            "1003": { name: "عمار عطية", phone: "01000000003" }
          };
          var sample = sampleBookings[booking.id.slice(4)];
          if (sample) {
            booking.customerName = sample.name;
            booking.phone = sample.phone;
          }
        }
        if (courtIdMap[booking.courtId]) booking.courtId = courtIdMap[booking.courtId];
        if (booking.id === "حجز-1003") booking.notes = "";
        if (!booking.startAt) {
          booking.startAt = SharedHelpers.legacyStartAt(booking.date, booking.startTime);
        }
        booking.duration = Number(booking.duration) || 1;
        if (booking.status === "No-show" || booking.status === "No Show") {
          booking.status = "NoShow";
        }
        if (!booking.createdAt || !Number.isFinite(new Date(booking.createdAt).getTime())) {
          var legacyCode = /^حجز-(\d+)$/.exec(booking.id || "");
          var fallbackCreatedAt = new Date(Date.UTC(legacyCode ? 2000 : 2001, 0, 1));
          fallbackCreatedAt.setUTCMinutes(legacyCode ? Number(legacyCode[1]) : index);
          booking.createdAt = fallbackCreatedAt.toISOString();
        }
        if (!Number.isFinite(Number(booking.price))) {
          var court = this.getCourt(booking.courtId);
          booking.price = court ? Number(court.rate) * booking.duration : 0;
        }
        if (!Number.isFinite(Number(booking.priceAtBooking))) {
          booking.priceAtBooking = Number(booking.price);
        }
        delete booking.date;
        delete booking.startTime;
      }, this);
      var courtFormats = ["5v5", "6v6", "7v7", "11v11", "Other"];
      var courtSurfaces = [
        "عشب صناعي احترافي", "عشب صناعي عادي", "عشب هجين", "نجيل طبيعي", "أخرى", "Other"
      ];
      this.courts.forEach(function (court) {
        if (!courtFormats.includes(court.format)) {
          court.formatOriginal = court.format;
          court.format = "Other";
        }
        if (!courtSurfaces.includes(court.surface)) {
          court.surfaceOriginal = court.surface;
          court.surface = "أخرى";
        }
        court.rate = Number.isInteger(Number(court.rate)) && Number(court.rate) >= 1
          ? Number(court.rate) : 200;
      });

      var migrationDone = localStorage.getItem(STORAGE_BOOKING_CODES_MIGRATED) === "true";
      if (!migrationDone) {
        this.bookings.sort(function (a, b) {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        });
        this.bookings.forEach(function (booking, index) {
          bookingCodeMap.push({
            oldId: legacyBookingIds[index],
            newId: "حجز-" + (1001 + index)
          });
          booking.id = "حجز-" + (1001 + index);
        });
        localStorage.setItem(STORAGE_BOOKING_CODE_MAP, JSON.stringify(bookingCodeMap));
        localStorage.setItem(STORAGE_BOOKING_CODES_MIGRATED, "true");
        var previousBookingCounter = Number(localStorage.getItem(STORAGE_BOOKING_CODE_COUNTER));
        var nextBookingCode = 1001 + this.bookings.length;
        if (Number.isSafeInteger(previousBookingCounter) && previousBookingCounter >= 1000) {
          nextBookingCode = Math.max(nextBookingCode, previousBookingCounter + 1);
        }
        localStorage.setItem(STORAGE_BOOKING_CODE_COUNTER, String(nextBookingCode));
      } else {
        var nextBookingCode = Number(localStorage.getItem(STORAGE_BOOKING_CODE_COUNTER));
        var highestBookingCode = this.bookings.reduce(function (highest, booking) {
          var match = /^حجز-(\d+)$/.exec(booking.id || "");
          return match ? Math.max(highest, Number(match[1])) : highest;
        }, 1000);
        if (!Number.isSafeInteger(nextBookingCode) || nextBookingCode <= highestBookingCode) {
          localStorage.setItem(STORAGE_BOOKING_CODE_COUNTER, String(highestBookingCode + 1));
        }
        var uniqueCodes = {};
        this.bookings.forEach(function (booking) {
          if (!/^حجز-\d+$/.test(booking.id || "") || uniqueCodes[booking.id]) {
            booking.id = this.generateBookingCode();
          }
          uniqueCodes[booking.id] = true;
        }, this);
      }
      var nextCourtCode = Number(localStorage.getItem(STORAGE_COURT_CODE_COUNTER));
      var highestCourtCode = this.courts.reduce(function (highest, court) {
        var match = /^ملعب-(\d+)$/.exec(court.id || "");
        return match ? Math.max(highest, Number(match[1])) : highest;
      }, 0);
      if (!Number.isSafeInteger(nextCourtCode) || nextCourtCode <= highestCourtCode) {
        localStorage.setItem(STORAGE_COURT_CODE_COUNTER, String(highestCourtCode + 1));
      }
      this.saveData();
    },

    applyText: function () {
      var root = document.documentElement;
      root.setAttribute("lang", "ar");
      root.setAttribute("dir", "rtl");
      document.querySelectorAll("[data-i18n]").forEach(function (node) {
        node.textContent = this.t(node.getAttribute("data-i18n"));
      }, this);
      document.querySelectorAll("[data-i18n-ph]").forEach(function (node) {
        node.setAttribute("placeholder", this.t(node.getAttribute("data-i18n-ph")));
      }, this);
    },

    getCourt: function (courtId) {
      return this.courts.find(function (court) { return court.id === courtId; });
    },

    getCourtNameById: function (courtId) {
      var court = this.getCourt(courtId);
      return court ? court.name : courtId;
    },

    translateStatus: function (status) {
      var keys = {
        Confirmed: "statusConfirmed",
        Pending: "statusPending",
        Cancelled: "statusCancelled",
        NoShow: "statusNoShow",
        Active: "statusActive",
        Maintenance: "statusMaintenance"
      };
      return this.t(keys[status] || status);
    },

    getScheduleConflict: function (candidate, ignoreId) {
      if (candidate.status === "Cancelled" || candidate.status === "NoShow") return null;
      return this.bookings.find(function (booking) {
        if (booking.id === ignoreId ||
            booking.status === "Cancelled" || booking.status === "NoShow") return false;
        if (booking.courtId !== candidate.courtId) return false;
        return SharedHelpers.overlaps(
          { startAt: SharedHelpers.bookingStartAt(candidate), duration: candidate.duration },
          { startAt: SharedHelpers.bookingStartAt(booking), duration: booking.duration }
        );
      }) || null;
    },

    getAvailableSlots: function (courtId, date, duration, ignoreId) {
      var court = this.getCourt(courtId);
      if (!court || court.status !== "Active" || !this.isValidDate(date)) return [];
      return this.getSlotStates(courtId, date, duration, ignoreId)
        .filter(function (slot) { return slot.state === "available"; })
        .map(function (slot) { return slot.time; });
    },

    getSlotStates: function (courtId, date, duration, ignoreId) {
      if (!this.isValidDate(date)) return [];
      date = this.getOperatingDateForSelection(date);
      var selectedDuration = Number(duration);
      var closeAt = new Date(SharedHelpers.startAtForSlot(date, "15:00")).getTime() +
        12 * 60 * 60 * 1000;
      var times = ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00",
        "21:00", "22:00", "23:00", "00:00", "01:00", "02:00"];
      return times.map(function (time) {
        var startAt = SharedHelpers.startAtForSlot(date, time);
        var start = new Date(startAt).getTime();
        var end = start + selectedDuration * 60 * 60 * 1000;
        var state = "available";
        if (end > closeAt || selectedDuration < 1 || selectedDuration > 4) {
          state = "closed";
        } else if (start <= Date.now()) {
          state = "past";
        } else if (this.getScheduleConflict({
          courtId: courtId,
          startAt: startAt,
          duration: selectedDuration,
          status: "Confirmed"
        }, ignoreId)) {
          state = "booked";
        } else if (!this.getCourt(courtId) || this.getCourt(courtId).status !== "Active") {
          state = "booked";
        }
        return { time: time, startAt: startAt, state: state };
      }, this);
    },

    findFirstAvailableOperatingDate: function (courtId, date, duration, ignoreId) {
      var candidate = SharedHelpers.dateFromISODate(date);
      if (!candidate) return "";
      for (var offset = 1; offset <= 365; offset += 1) {
        candidate.setDate(candidate.getDate() + 1);
        var dateKey = SharedHelpers.dateKey(candidate);
        if (this.getAvailableSlots(courtId, dateKey, duration, ignoreId).length) return dateKey;
      }
      return "";
    },

    renderAvailability: function (container, courtId, date, duration, ignoreId, selectable) {
      if (!container) return;
      var selectedTime = document.getElementById("start-time").value;
      var slots = this.getSlotStates(courtId, date, duration, ignoreId);
      if (!slots.length) {
        container.innerHTML = '<span class="availability-empty">' +
          this.escapeHtml(this.t("selectCourtDate")) + "</span>";
        return;
      }
      var stateLabels = {
        available: this.t("slotAvailable"),
        selected: this.t("slotSelected"),
        booked: this.t("slotBooked"),
        past: this.t("slotPast"),
        closed: this.t("slotClosed")
      };
      var markup = '<div class="slot-legend" aria-label="' +
        this.escapeHtml(this.t("slotLegend")) + '">' +
        ["available", "selected", "booked", "past", "closed"].map(function (state) {
          return '<span class="slot-legend-item slot-' + state + '">' +
            '<span aria-hidden="true"></span>' + this.escapeHtml(stateLabels[state]) + "</span>";
        }, this).join("") + "</div>";
      markup += '<div class="availability-slots" role="group" aria-label="' +
        this.escapeHtml(this.t("availabilityLabel")) + '">' + slots.map(function (slot) {
          var state = slot.time === selectedTime && slot.state === "available"
            ? "selected" : slot.state;
          var disabled = state !== "available" && state !== "selected";
          var label = this.formatTime(slot.time);
          return '<button type="button" class="availability-time slot-' + state + '"' +
            ' data-time="' + slot.time + '" aria-pressed="' + (state === "selected") + '"' +
            (disabled || !selectable ? " disabled" : "") + '><bdi>' +
            this.escapeHtml(label) + "</bdi><span>" +
            this.escapeHtml(stateLabels[state]) + "</span></button>";
        }, this).join("") + "</div>";
      container.innerHTML = markup;
    },

    renderHome: function () {
      var grid = document.getElementById("home-courts-grid");
      if (!grid) return;
      var dateInput = document.getElementById("availability-date");
      if (!dateInput.value) dateInput.value = this.getTodayISO();
      dateInput.min = this.getTodayISO();
      var date = dateInput.value;
      var operatingDate = this.getOperatingDateForSelection(date);
      var dayName = document.getElementById("availability-day-name");
      dayName.textContent = this.getDayName(operatingDate)
        ? this.t("dateEcho") + " " + this.formatDate(operatingDate)
        : "";

      var activeCount = this.courts.filter(function (court) {
        return court.status === "Active";
      }).length;
      document.getElementById("home-total-courts").textContent = this.formatNumber(this.courts.length);
      document.getElementById("home-active-courts").textContent = this.formatNumber(activeCount);
      document.getElementById("home-total-bookings").textContent = this.formatNumber(this.bookings.length);

      grid.innerHTML = this.courts.map(function (court) {
        var statusClass = court.status === "Active" ? "status-active" : "status-maintenance";
        var slots = court.status === "Active"
          ? this.getAvailableSlots(court.id, date, 1)
          : [];
        var slotMarkup = slots.length
          ? slots.map(function (time) {
            return '<span class="availability-time">' +
              this.escapeHtml(this.formatTime(time)) + "</span>";
          }, this).join("")
          : '<span class="availability-empty">' + this.escapeHtml(this.t("noAvailableHours")) + "</span>";
        return '<article class="court-card">' +
          '<div class="court-card-top"><h3>' + this.escapeHtml(court.name) + "</h3>" +
          '<span class="status-pill ' + statusClass + '">' +
          this.escapeHtml(this.translateStatus(court.status)) + "</span></div>" +
          '<div class="court-card-body">' +
          '<div class="court-meta-row"><span>' + this.escapeHtml(this.t("courtSizeLabel")) +
          "</span><strong>" + this.escapeHtml(this.formatCourtFormat(court.format)) + "</strong></div>" +
          '<div class="court-meta-row"><span>' + this.escapeHtml(this.t("courtSurfaceLabel")) +
          "</span><strong>" + this.escapeHtml(court.surface) + "</strong></div>" +
          '<div class="court-meta-row"><span>' + this.escapeHtml(this.t("courtRateLabel")) +
          '</span><strong>' + this.formatNumber(court.rate) + " " +
          this.escapeHtml(this.t("egp")) + "</strong></div>" +
          '<div class="court-availability"><strong>' + this.escapeHtml(this.t("availabilityLabel")) +
          " — " + this.escapeHtml(this.getDayName(operatingDate)) + "</strong>" +
          '<div class="availability-slots">' + slotMarkup + "</div></div></div>" +
          '<div class="court-card-footer"><strong><bdi>' + this.escapeHtml(court.id) + "</bdi>" +
          '</strong><a href="login.html" class="btn btn-dark btn-sm">' +
          this.escapeHtml(this.t("bookThisCourt")) + "</a></div></article>";
      }, this).join("");
    },

    renderTeam: function () {
      var grid = document.getElementById("team-grid");
      if (!grid) return;
      grid.innerHTML = TEAM_MEMBERS.map(function (member) {
        return '<article class="team-card">' +
          '<div class="team-avatar">' + this.escapeHtml(member.initials) + "</div>" +
          '<div class="team-card-body"><h3 class="team-member-name">' +
          this.escapeHtml(member.name) + '</h3><p class="team-member-role">' +
          this.escapeHtml(member.role) + '</p><p class="team-member-bio">' +
          this.escapeHtml(this.t("memberPlaceholderBio")) + "</p></div></article>";
      }, this).join("");
    },

    showAlert: function (boxId, message, isError) {
      var box = document.getElementById(boxId);
      if (!box) return;
      box.textContent = message;
      box.classList.remove("hidden", "error");
      if (isError) box.classList.add("error");
    },

    hideAlert: function (boxId) {
      var box = document.getElementById(boxId);
      if (!box) return;
      box.classList.add("hidden");
      box.textContent = "";
    },

    clearBookingErrors: function () {
      ["customer-name", "customer-phone", "court-name", "booking-status",
        "booking-date", "duration-hours", "start-time"].forEach(function (id) {
        this.clearBookingFieldError(id);
      }, this);
    },

    clearBookingFieldError: function (id) {
      var field = document.getElementById(id);
      var error = document.getElementById(id + "-error");
      if (field) {
        field.classList.remove("field-invalid");
        field.removeAttribute("aria-invalid");
      }
      if (error) error.textContent = "";
    },

    setBookingFieldError: function (id, message) {
      var field = document.getElementById(id);
      var error = document.getElementById(id + "-error");
      if (field) {
        field.classList.add("field-invalid");
        field.setAttribute("aria-invalid", "true");
      }
      if (error) error.textContent = message;
    },

    openBookingDialog: function (trigger) {
      var dialog = document.getElementById("booking-dialog");
      this.bookingDialogReturnFocus = trigger || document.activeElement;
      document.documentElement.classList.add("booking-modal-open");
      if (!dialog.open) dialog.showModal();
      document.getElementById("customer-name").focus();
    },

    closeBookingDialog: function () {
      var dialog = document.getElementById("booking-dialog");
      if (dialog.open) dialog.close();
    },

    restoreBookingDialogFocus: function () {
      var trigger = this.bookingDialogReturnFocus;
      if (trigger && trigger.isConnected) {
        trigger.focus();
      } else if (trigger && trigger.getAttribute("data-booking-action") === "edit") {
        var id = trigger.getAttribute("data-id");
        var replacement = Array.prototype.slice.call(
          document.querySelectorAll('[data-booking-action="edit"]')
        ).find(function (button) { return button.getAttribute("data-id") === id; });
        (replacement || document.getElementById("btn-new-booking")).focus();
      } else {
        document.getElementById("btn-new-booking").focus();
      }
      this.bookingDialogReturnFocus = null;
    },

    validateBooking: function () {
      this.clearBookingErrors();
      this.hideAlert("alert-box");
      var id = document.getElementById("booking-id").value.trim();
      var customerName = document.getElementById("customer-name").value.trim();
      var phone = SharedHelpers.normalizePhone(document.getElementById("customer-phone").value);
      var existing = this.bookings.find(function (item) { return item.id === id; });
      var courtId = document.getElementById("court-name").value;
      var status = document.getElementById("booking-status").value;
      var date = document.getElementById("booking-date").value;
      var time = document.getElementById("start-time").value;
      var duration = Number(document.getElementById("duration-hours").value);
      var notes = document.getElementById("booking-notes").value.trim();
      var court = this.getCourt(courtId);
      var startAt = SharedHelpers.startAtForSlot(this.getOperatingDateForSelection(date), time);
      var calculatedPrice = court ? Number(court.rate) * duration : NaN;
      var existingUnitPrice = existing
        ? Number(existing.priceAtBooking || existing.price) / SharedHelpers.bookingDuration(existing)
        : NaN;
      var price = existing && existing.courtId === courtId
        ? existingUnitPrice * duration
        : calculatedPrice;
      var unchangedMaintenanceBooking = existing && court &&
        court.status === "Maintenance" && existing.courtId === courtId &&
        SharedHelpers.bookingStartAt(existing) === startAt &&
        SharedHelpers.bookingDuration(existing) === duration &&
        existing.status !== "Cancelled" && existing.status !== "NoShow" &&
        status !== "Cancelled" && status !== "NoShow";
      var valid = true;

      if (!customerName) {
        this.setBookingFieldError("customer-name", this.t("fieldRequired"));
        valid = false;
      }
      if (!/^01[0125]\d{8}$/.test(phone)) {
        this.setBookingFieldError("customer-phone", this.t("phoneError"));
        valid = false;
      }
      if (!court) {
        this.setBookingFieldError("court-name", this.t("fieldRequired"));
        valid = false;
      }
      var existingOperatingDate = existing
        ? SharedHelpers.operatingDate(SharedHelpers.bookingStartAt(existing))
        : "";
      if (!this.isValidDate(date) ||
          (date < this.getOperatingTodayISO() && date !== existingOperatingDate)) {
        this.setBookingFieldError("booking-date",
          date && date < this.getOperatingTodayISO() && date !== existingOperatingDate
            ? this.t("pastDateBooking") : this.t("fieldRequired"));
        valid = false;
      }
      if (!Number.isInteger(duration) || duration < 1 || duration > 4) {
        this.setBookingFieldError("duration-hours", this.t("fieldRequired"));
        valid = false;
      }
      if (!["Confirmed", "Pending", "Cancelled", "NoShow"].includes(status)) {
        this.setBookingFieldError("booking-status", this.t("fieldRequired"));
        valid = false;
      }
      if (!startAt) {
        this.setBookingFieldError("start-time", this.t("fieldRequired"));
        valid = false;
      }
      if (!valid || !Number.isFinite(price) || price < 0) return null;

      var booking = {
        id: id,
        customerName: customerName,
        phone: phone,
        courtId: courtId,
        status: status,
        startAt: startAt,
        duration: duration,
        price: price,
        priceAtBooking: price,
        createdAt: existing ? existing.createdAt : new Date().toISOString(),
        notes: notes
      };
      var unchangedPastStart = existing &&
        SharedHelpers.bookingStartAt(existing) === startAt;
      if (new Date(startAt).getTime() <= Date.now() && !unchangedPastStart) {
        this.setBookingFieldError("start-time", this.t("pastTimeBooking"));
        return null;
      }
      var slot = this.getSlotStates(courtId, date, duration, id).find(function (item) {
        return item.time === time;
      });
      if (!slot || (!unchangedMaintenanceBooking && slot.state !== "available" && slot.state !== "past" &&
          status !== "Cancelled" && status !== "NoShow")) {
        this.showAlert("alert-box", this.t("conflictSameCourt"), true);
        return null;
      }
      if (court.status !== "Active" && !unchangedMaintenanceBooking &&
          status !== "Cancelled" && status !== "NoShow") {
        this.showAlert("alert-box", this.t("conflictMaintenance"), true);
        return null;
      }
      var conflict = this.getScheduleConflict(booking, id);
      if (conflict) {
        this.showAlert("alert-box", this.t("conflictSameCourt"), true);
        return null;
      }
      booking.id = id || this.generateBookingCode();
      return booking;
    },

    populateCourtSelects: function () {
      var bookingSelect = document.getElementById("court-name");
      var filterSelect = document.getElementById("filter-court");
      if (!bookingSelect || !filterSelect) return;
      var bookingValue = bookingSelect.value;
      var filterValue = filterSelect.value || "ALL";
      bookingSelect.innerHTML = this.courts.map(function (court) {
        var suffix = court.status === "Maintenance"
          ? " (" + this.t("statusMaintenance") + ")"
          : "";
        return '<option value="' + this.escapeHtml(court.id) + '"' +
          (court.status === "Maintenance" ? " disabled" : "") + ">" +
          this.escapeHtml(court.name + suffix) + "</option>";
      }, this).join("");
      filterSelect.innerHTML = '<option value="ALL">' +
        this.escapeHtml(this.t("optAllCourts")) + "</option>" +
        this.courts.map(function (court) {
          return '<option value="' + this.escapeHtml(court.id) + '">' +
            this.escapeHtml(court.name) + "</option>";
        }, this).join("");
      if (this.getCourt(bookingValue)) bookingSelect.value = bookingValue;
      if (filterValue === "ALL" || this.getCourt(filterValue)) filterSelect.value = filterValue;
    },

    resetBookingForm: function () {
      var form = document.getElementById("booking-form");
      if (!form) return;
      form.reset();
      document.getElementById("booking-id").value = "";
      document.getElementById("booking-date").value = this.getTodayISO();
      document.getElementById("booking-date").min = this.getTodayISO();
      document.getElementById("start-time").value = "";
      document.getElementById("duration-hours").value = "1";
      document.getElementById("total-price").textContent = "200 جنيه";
      document.getElementById("form-heading").textContent = this.t("formAddBooking");
      document.getElementById("form-mode-badge").textContent = this.t("badgeNew");
      document.getElementById("form-mode-badge").classList.remove("editing");
      document.getElementById("btn-submit").textContent = this.t("btnSaveBooking");
      this.populateCourtSelects();
      this.clearBookingErrors();
      this.updateBookingPrice();
      this.updateBookingAvailability();
    },

    updateBookingPrice: function () {
      var court = this.getCourt(document.getElementById("court-name").value);
      var duration = Number(document.getElementById("duration-hours").value);
      var bookingId = document.getElementById("booking-id").value;
      var existing = this.bookings.find(function (booking) { return booking.id === bookingId; });
      var price = existing && existing.courtId === (court && court.id)
        ? Number(existing.priceAtBooking || existing.price) /
          SharedHelpers.bookingDuration(existing) * duration
        : court ? Number(court.rate) * duration : 200 * duration;
      document.getElementById("total-price").textContent =
        this.formatNumber(price) + " جنيه";
    },

    updateBookingAvailability: function () {
      var courtId = document.getElementById("court-name").value;
      var date = document.getElementById("booking-date").value;
      var duration = Number(document.getElementById("duration-hours").value);
      var editId = document.getElementById("booking-id").value;
      var dayName = document.getElementById("booking-day-name");
      var operatingDate = this.getOperatingDateForSelection(date);
      dayName.textContent = this.getDayName(operatingDate)
        ? this.t("dateEcho") + " " + this.formatDate(operatingDate)
        : "";
      document.getElementById("booking-date-echo").textContent =
        this.getDayName(operatingDate) ? this.formatDate(operatingDate) : "";
      var container = document.getElementById("booking-free-hours");
      var selectedTime = document.getElementById("start-time");
      var stateSlots = this.getSlotStates(courtId, date, duration, editId);
      var editingBooking = this.bookings.find(function (booking) { return booking.id === editId; });
      var retained = stateSlots.find(function (slot) {
        return slot.time === selectedTime.value &&
          (slot.state === "available" || (editId && slot.state === "past") ||
            (editingBooking && editingBooking.courtId === courtId &&
              SharedHelpers.bookingStartAt(editingBooking) === slot.startAt &&
              SharedHelpers.bookingDuration(editingBooking) === duration &&
              editingBooking.status !== "Cancelled" && editingBooking.status !== "NoShow"));
      });
      if (!retained) {
        var firstAvailable = stateSlots.find(function (slot) {
          return slot.state === "available";
        });
        selectedTime.value = firstAvailable ? firstAvailable.time : "";
      }
      if (!this.getCourt(courtId) || !this.isValidDate(date)) {
        container.textContent = this.t("selectCourtDate");
        return;
      }
      var hasAvailable = stateSlots.some(function (slot) {
        return slot.state === "available";
      });
      if (!hasAvailable && !(editId && retained)) {
        var firstDate = this.findFirstAvailableOperatingDate(courtId, date, duration, editId);
        container.innerHTML = '<p class="availability-empty">' +
          this.escapeHtml(this.t("noSlotsDay")) + "</p>" +
          '<button type="button" class="btn btn-secondary btn-first-available" ' +
          (firstDate ? "" : "disabled ") + 'data-first-available>' +
          this.escapeHtml(this.t("firstAvailableDay")) + "</button>";
        var firstAvailableButton = container.querySelector("[data-first-available]");
        if (firstAvailableButton && firstDate) {
          firstAvailableButton.addEventListener("click", function () {
            document.getElementById("booking-date").value = firstDate;
            document.getElementById("booking-date").dispatchEvent(new Event("change"));
          });
        }
        this.updateBookingTimeLabel();
        return;
      }
      this.renderAvailability(container, courtId, date, duration, editId, true);
      this.updateBookingTimeLabel();
    },

    populateBookingEdit: function (id, trigger) {
      var booking = this.bookings.find(function (item) { return item.id === id; });
      if (!booking) return;
      this.hideAlert("alert-box");
      document.getElementById("booking-id").value = booking.id;
      document.getElementById("customer-name").value = booking.customerName;
      document.getElementById("customer-phone").value = booking.phone;
      document.getElementById("court-name").value = booking.courtId;
      document.getElementById("booking-status").value = booking.status;
      var startAt = SharedHelpers.dateFromISO(SharedHelpers.bookingStartAt(booking));
      document.getElementById("booking-date").value =
        SharedHelpers.operatingDate(SharedHelpers.bookingStartAt(booking));
      document.getElementById("start-time").value =
        String(startAt.getHours()).padStart(2, "0") + ":00";
      document.getElementById("duration-hours").value = String(booking.duration);
      document.getElementById("total-price").textContent =
        this.formatNumber(booking.priceAtBooking || booking.price) + " جنيه";
      document.getElementById("booking-notes").value = booking.notes || "";
      document.getElementById("form-heading").innerHTML =
        this.escapeHtml(this.t("formUpdateBooking")) + ' (<bdi dir="ltr">' +
        this.escapeHtml(booking.id) + "</bdi>)";
      document.getElementById("form-mode-badge").textContent = this.t("badgeEditing");
      document.getElementById("form-mode-badge").classList.add("editing");
      document.getElementById("btn-submit").textContent = this.t("btnUpdateBooking");
      this.updateBookingAvailability();
      this.updateBookingTimeLabel();
      this.openBookingDialog(trigger);
    },

    getStatusClass: function (status) {
      var classes = {
        Confirmed: "status-confirmed",
        Pending: "status-pending",
        Cancelled: "status-cancelled",
        NoShow: "status-no-show",
        Active: "status-active",
        Maintenance: "status-maintenance"
      };
      return classes[status] || "status-pending";
    },

    renderStats: function () {
      var confirmed = this.bookings.filter(function (booking) {
        return booking.status === "Confirmed";
      });
      document.getElementById("stat-total").textContent = this.formatNumber(this.bookings.length);
      document.getElementById("stat-confirmed").textContent = this.formatNumber(confirmed.length);
      document.getElementById("stat-pending").textContent = this.formatNumber(
        this.bookings.filter(function (booking) { return booking.status === "Pending"; }).length
      );
      document.getElementById("stat-revenue").textContent = this.formatNumber(
        confirmed.reduce(function (total, booking) {
          return total + (Number(booking.price) || 0);
        }, 0)
      );
      document.getElementById("stat-total-caption").textContent = this.t("statsCaptionTotal");
      document.getElementById("stat-confirmed-caption").textContent = this.t("statsCaptionConfirmed");
      document.getElementById("stat-pending-caption").textContent = this.t("statsCaptionPending");
      document.getElementById("stat-revenue-caption").textContent = this.t("statsCaptionRevenue");
    },

    renderCourtStats: function () {
      var active = this.courts.filter(function (court) { return court.status === "Active"; });
      var maintenance = this.courts.filter(function (court) {
        return court.status === "Maintenance";
      });
      var averageRate = this.courts.length
        ? this.courts.reduce(function (total, court) {
          return total + Number(court.rate || 0);
        }, 0) / this.courts.length
        : 0;
      document.getElementById("stat-court-total").textContent = this.formatNumber(this.courts.length);
      document.getElementById("stat-court-active").textContent = this.formatNumber(active.length);
      document.getElementById("stat-court-maintenance").textContent = this.formatNumber(maintenance.length);
      document.getElementById("stat-court-average").textContent =
        this.formatNumber(Math.round(averageRate)) + " جنيه";
    },

    renderBookingsTable: function () {
      var query = document.getElementById("search-input").value.trim().toLowerCase();
      var courtFilter = document.getElementById("filter-court").value;
      var statusFilter = document.getElementById("filter-status").value;
      var dateFilter = document.getElementById("filter-date").value;
      var dateChip = this.bookingDateChip || "all";
      var dateEcho = document.getElementById("filter-date-echo");
      dateEcho.textContent = dateFilter
        ? this.t("dateEcho") + " " + this.formatDate(dateFilter)
        : "";
      document.querySelectorAll("[data-date-chip]").forEach(function (chip) {
        var active = chip.getAttribute("data-date-chip") === dateChip;
        chip.classList.toggle("active", active);
        chip.setAttribute("aria-pressed", String(active));
      });
      var weekStart = SharedHelpers.dateFromISODate(this.getOperatingTodayISO());
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      var weekEnd = new Date(weekStart.getTime());
      weekEnd.setDate(weekEnd.getDate() + 7);
      var filtered = this.bookings.filter(function (booking) {
        var courtName = this.getCourtNameById(booking.courtId);
        if (courtFilter !== "ALL" && booking.courtId !== courtFilter) return false;
        if (statusFilter !== "ALL" && booking.status !== statusFilter) return false;
        if (dateFilter && SharedHelpers.operatingDate(SharedHelpers.bookingStartAt(booking)) !== dateFilter) return false;
        if (dateChip === "week") {
          var bookingDate = SharedHelpers.dateFromISODate(
            SharedHelpers.operatingDate(SharedHelpers.bookingStartAt(booking))
          );
          if (!bookingDate || bookingDate < weekStart || bookingDate >= weekEnd) return false;
        }
        var content = [
          booking.id, booking.customerName, booking.phone, courtName, booking.notes || ""
        ].join(" ").toLowerCase();
        return !query || content.indexOf(query) !== -1;
      }, this).sort(function (a, b) {
        var first = SharedHelpers.dateFromISO(SharedHelpers.bookingStartAt(a));
        var second = SharedHelpers.dateFromISO(SharedHelpers.bookingStartAt(b));
        return (first ? first.getTime() : Number.MAX_SAFE_INTEGER) -
          (second ? second.getTime() : Number.MAX_SAFE_INTEGER);
      });
      var tbody = document.getElementById("bookings-tbody");
      var empty = document.getElementById("empty-state");
      document.getElementById("filtered-count").textContent =
        SharedHelpers.formatRecordCount(filtered.length);
      if (!filtered.length) {
        tbody.innerHTML = "";
        empty.classList.remove("hidden");
        return;
      }
      empty.classList.add("hidden");
      tbody.innerHTML = filtered.map(function (booking) {
        var startAt = SharedHelpers.bookingStartAt(booking);
        var startDate = SharedHelpers.dateFromISO(startAt);
        var operatingDate = SharedHelpers.operatingDate(startAt);
        var dateLabel = SharedHelpers.formatBookingDate(operatingDate);
        var timeLabel = SharedHelpers.formatTimeRange(startAt, booking.duration) +
          " · " + SharedHelpers.formatDuration(booking.duration);
        var afterMidnight = startDate && startDate.getHours() < 3
          ? '<small class="after-midnight-tag" title="' +
            this.escapeHtml("ضمن جلسة " + SharedHelpers.formatBookingDate(operatingDate) +
              " · الوقت الفعلي " + SharedHelpers.formatBookingDate(
                SharedHelpers.dateKey(startDate)
              )) + '">بعد منتصف الليل</small>' : "";
        var note = booking.notes
          ? '<span class="booking-note" title="' + this.escapeHtml(booking.notes) +
            '" aria-label="ملاحظة">ملاحظة</span>'
          : "";
        return "<tr><td data-label=\"" + this.escapeHtml(this.t("thId")) +
          "\"><span class=\"cell-primary booking-code\"><bdi>" + this.escapeHtml(booking.id) +
          "</bdi></span></td><td data-label=\"" + this.escapeHtml(this.t("thCustomer")) +
          "\"><span class=\"cell-primary\">" + this.escapeHtml(booking.customerName) +
          "</span><span class=\"cell-sub customer-meta\"><bdi dir=\"ltr\">" +
          this.escapeHtml(SharedHelpers.normalizePhone(booking.phone)) + "</bdi>" +
          note + "</span></td><td data-label=\"" + this.escapeHtml(this.t("thCourt")) + "\">" +
          this.escapeHtml(this.getCourtNameById(booking.courtId)) + "</td><td data-label=\"" +
          this.escapeHtml(this.t("thDateTime")) + '" class="booking-date-cell">' +
          '<span class="cell-primary booking-date-line"><bdi>' + this.escapeHtml(dateLabel) +
          "</bdi></span>" +
          '<span class="cell-sub booking-time-line"><bdi>' +
          this.escapeHtml(timeLabel) + "</bdi>" + afterMidnight +
          "</span></td><td data-label=\"" +
          this.escapeHtml(this.t("thPrice")) +
          '"><span class="cell-primary booking-price"><bdi>' +
          this.formatNumber(booking.priceAtBooking || booking.price) +
          " " + this.escapeHtml(this.t("egp")) + "</bdi></span></td>" +
          '<td data-label="' + this.escapeHtml(this.t("thStatus")) +
          '"><span class="status-pill ' + this.getStatusClass(booking.status) + '">' +
          this.escapeHtml(this.translateStatus(booking.status)) + "</span></td><td data-label=\"" +
          this.escapeHtml(this.t("thActions")) + '">' +
          '<div class="action-buttons"><button type="button" class="btn btn-secondary btn-sm" ' +
          'data-booking-action="edit" data-id="' + this.escapeHtml(booking.id) + '">' +
          this.escapeHtml(this.t("btnEdit")) + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm btn-action-delete" data-booking-action="delete" ' +
          'data-id="' + this.escapeHtml(booking.id) + '">' +
          '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M2 4h12M6 4V2h4v2m-7 0 1 10h8l1-10M6.5 6.5v5m3-5v5"/></svg>' +
          this.escapeHtml(this.t("btnDelete")) + "</button></div></td></tr>";
      }, this).join("");
    },

    renderCourtsTable: function () {
      var tbody = document.getElementById("courts-tbody");
      if (!tbody) return;
      var query = document.getElementById("search-court-input").value.trim().toLowerCase();
      var statusFilter = document.getElementById("filter-court-status").value;
      var filtered = this.courts.filter(function (court) {
        if (statusFilter !== "ALL" && court.status !== statusFilter) return false;
        var searchContent = [
          court.id, court.name, this.formatCourtFormat(court.format),
          court.formatOriginal || "", this.formatCourtSurface(court.surface),
          court.surfaceOriginal || ""
        ].join(" ").toLowerCase();
        return !query || searchContent.indexOf(query) !== -1;
      }, this);
      document.getElementById("courts-count").textContent =
        SharedHelpers.formatRecordCount(filtered.length);
      var emptyState = document.getElementById("courts-empty-state");
      emptyState.classList.toggle("hidden", filtered.length > 0);
      emptyState.querySelector("strong").textContent = this.courts.length
        ? "لا توجد ملاعب مطابقة"
        : this.t("emptyCourtsTitle");
      emptyState.querySelector("p").textContent = this.courts.length
        ? "غيّر عوامل التصفية أو البحث."
        : this.t("emptyCourts");
      document.getElementById("btn-courts-empty-add").classList.toggle("hidden", this.courts.length > 0);
      document.getElementById("btn-courts-empty-add").setAttribute(
        "aria-label", this.t("btnNewCourt")
      );
      tbody.innerHTML = filtered.map(function (court) {
        var formatTitle = court.formatOriginal
          ? ' title="' + this.escapeHtml(court.formatOriginal) + '"' : "";
        var surfaceTitle = court.surfaceOriginal
          ? ' title="' + this.escapeHtml(court.surfaceOriginal) + '"' : "";
        return "<tr><td data-label=\"" + this.escapeHtml(this.t("thCourtId")) +
          "\"><span class=\"cell-primary\"><bdi>" + this.escapeHtml(court.id) +
          "</bdi></span></td><td data-label=\"" + this.escapeHtml(this.t("thCourtName")) +
          "\"><span class=\"cell-primary\">" + this.escapeHtml(court.name) +
          "</span></td><td data-label=\"" + this.escapeHtml(this.t("thCourtFormat")) +
          '"><span class="court-cell-value"' + formatTitle + ">" +
          this.escapeHtml(this.formatCourtFormat(court.format)) +
          "</span></td><td data-label=\"" + this.escapeHtml(this.t("thCourtSurface")) +
          '"><span class="court-cell-value"' + surfaceTitle + ">" +
          this.escapeHtml(this.formatCourtSurface(court.surface)) +
          '</span></td><td data-label="' +
          this.escapeHtml(this.t("thCourtRate")) + '"><span class="cell-primary"><bdi>' +
          this.formatNumber(court.rate) + " " + this.escapeHtml(this.t("egp")) +
          '</bdi></span></td><td data-label="' + this.escapeHtml(this.t("thStatus")) +
          '"><span class="status-pill ' +
          this.getStatusClass(court.status) + '">' +
          this.escapeHtml(this.translateStatus(court.status)) + "</span></td><td data-label=\"" +
          this.escapeHtml(this.t("thActions")) + '">' +
          '<div class="action-buttons"><button type="button" class="btn btn-secondary btn-sm" ' +
          'data-court-action="edit" data-id="' + this.escapeHtml(court.id) + '">' +
          this.escapeHtml(this.t("btnEdit")) + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm btn-action-delete" data-court-action="delete" ' +
          'data-id="' + this.escapeHtml(court.id) + '">' +
          '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M2 4h12M6 4V2h4v2m-7 0 1 10h8l1-10M6.5 6.5v5m3-5v5"/></svg>' +
          this.escapeHtml(this.t("btnDelete")) + "</button></div></td></tr>";
      }, this).join("");
    },

    renderAdmin: function () {
      var name = localStorage.getItem("tamas_admin_name");
      var badge = document.getElementById("admin-welcome-badge");
      if (badge && name) {
        badge.textContent = name;
        badge.classList.remove("hidden");
      }
      var footerYear = document.getElementById("footer-year");
      if (footerYear) footerYear.textContent = String(new Date().getFullYear());
      this.renderStats();
      this.renderCourtStats();
      this.renderBookingsTable();
      this.renderCourtsTable();
      var courtsActive = document.getElementById("tab-btn-courts").getAttribute("aria-selected") === "true";
      document.getElementById("booking-stats").classList.toggle("hidden", courtsActive);
      document.getElementById("court-stats").classList.toggle("hidden", !courtsActive);
      this.updateBookingPrice();
      this.updateBookingTimeLabel();
      this.updateBookingAvailability();
    },

    handleBookingSubmit: function (event) {
      event.preventDefault();
      var existingId = document.getElementById("booking-id").value.trim();
      var booking = this.validateBooking();
      if (!booking) return;
      if (existingId) {
        var index = this.bookings.findIndex(function (item) { return item.id === existingId; });
        if (index < 0) {
          this.showAlert("alert-box", this.t("alertRequired"), true);
          return;
        }
        this.bookings[index] = booking;
      } else {
        this.bookings.push(booking);
      }
      this.saveData();
      this.resetBookingForm();
      this.renderAdmin();
      this.closeBookingDialog();
      SharedHelpers.toast(this.t(existingId ? "alertBookingUpdated" : "alertBookingAdded"));
    },

    deleteBooking: function (id) {
      var self = this;
      SharedHelpers.confirm(this.t("confirmDeleteBooking")).then(function (confirmed) {
        if (!confirmed) return;
        var index = self.bookings.findIndex(function (booking) { return booking.id === id; });
        if (index < 0) return;
        var deleted = self.bookings.splice(index, 1)[0];
        self.saveData();
        if (document.getElementById("booking-id").value === id) self.resetBookingForm();
        SharedHelpers.toast(self.t("undoBookingDelete"), self.t("undo"), function () {
          if (self.bookings.some(function (booking) { return booking.id === deleted.id; })) return;
          self.bookings.splice(Math.min(index, self.bookings.length), 0, deleted);
          self.saveData();
          self.renderAdmin();
          SharedHelpers.toast(self.t("alertBookingRestored"));
        });
        self.renderAdmin();
      });
    },

    resetCourtForm: function () {
      var form = document.getElementById("court-form");
      if (!form) return;
      form.reset();
      document.getElementById("edit-court-id").value = "";
      document.getElementById("court-rate").value = "200";
      document.getElementById("input-court-surface").value = "عشب صناعي احترافي";
      document.getElementById("input-court-format").value = "6v6";
      document.getElementById("input-court-status").value = "Active";
      delete document.getElementById("input-court-format").dataset.originalValue;
      delete document.getElementById("input-court-surface").dataset.originalValue;
      document.getElementById("court-form-heading").textContent = this.t("formAddCourt");
      document.getElementById("court-mode-badge").textContent = this.t("badgeNew");
      document.getElementById("court-mode-badge").classList.remove("editing");
      document.getElementById("btn-save-court").textContent = this.t("btnSaveCourt");
      this.clearCourtErrors();
      this.hideAlert("court-alert-box");
    },

    clearCourtErrors: function () {
      ["input-court-name", "input-court-format", "input-court-surface", "court-rate"]
        .forEach(function (id) {
          var field = document.getElementById(id);
          var error = document.getElementById(id + "-error");
          field.classList.remove("field-invalid");
          field.removeAttribute("aria-invalid");
          error.textContent = "";
        });
    },

    setCourtFieldError: function (id, message) {
      var field = document.getElementById(id);
      var error = document.getElementById(id + "-error");
      field.classList.add("field-invalid");
      field.setAttribute("aria-invalid", "true");
      error.textContent = message;
    },

    openCourtDialog: function (trigger) {
      var dialog = document.getElementById("court-dialog");
      this.courtDialogReturnFocus = trigger || document.activeElement;
      document.documentElement.classList.add("booking-modal-open");
      if (!dialog.open) dialog.showModal();
      document.getElementById("input-court-name").focus();
    },

    closeCourtDialog: function () {
      var dialog = document.getElementById("court-dialog");
      if (dialog.open) dialog.close();
    },

    restoreCourtDialogFocus: function () {
      var trigger = this.courtDialogReturnFocus;
      if (trigger && trigger.isConnected && trigger.getClientRects().length) {
        trigger.focus();
      } else if (trigger && trigger.getAttribute("data-court-action") === "edit") {
        var id = trigger.getAttribute("data-id");
        var replacement = Array.prototype.slice.call(
          document.querySelectorAll('[data-court-action="edit"]')
        ).find(function (button) { return button.getAttribute("data-id") === id; });
        (replacement || document.getElementById("btn-new-court")).focus();
      } else {
        document.getElementById("btn-new-court").focus();
      }
      this.courtDialogReturnFocus = null;
    },

    populateCourtEdit: function (id, trigger) {
      var court = this.getCourt(id);
      if (!court) return;
      this.hideAlert("court-alert-box");
      this.clearCourtErrors();
      document.getElementById("edit-court-id").value = court.id;
      document.getElementById("input-court-name").value = court.name;
      document.getElementById("input-court-format").value =
        ["5v5", "6v6", "7v7", "11v11"].includes(court.format) ? court.format : "Other";
      document.getElementById("input-court-surface").value =
        ["عشب صناعي احترافي", "عشب صناعي عادي", "عشب هجين", "نجيل طبيعي"].includes(court.surface)
          ? court.surface : "Other";
      document.getElementById("input-court-format").dataset.originalValue = court.formatOriginal || "";
      document.getElementById("input-court-surface").dataset.originalValue =
        court.surfaceOriginal || (court.surface === "أخرى" ? "" : "");
      document.getElementById("court-rate").value = String(court.rate);
      document.getElementById("input-court-status").value = court.status;
      document.getElementById("court-form-heading").innerHTML =
        this.escapeHtml(this.t("formUpdateCourt")) + ' (<bdi dir="ltr">' +
        this.escapeHtml(court.id) + "</bdi>)";
      document.getElementById("court-mode-badge").textContent = this.t("badgeEditing");
      document.getElementById("court-mode-badge").classList.add("editing");
      document.getElementById("btn-save-court").textContent = this.t("btnUpdateCourt");
      this.openCourtDialog(trigger);
    },

    handleCourtSubmit: function (event) {
      event.preventDefault();
      this.hideAlert("court-alert-box");
      this.clearCourtErrors();
      var existingId = document.getElementById("edit-court-id").value.trim();
      var name = document.getElementById("input-court-name").value.trim();
      var format = document.getElementById("input-court-format").value;
      var surface = document.getElementById("input-court-surface").value;
      var rate = Number(document.getElementById("court-rate").value);
      var status = document.getElementById("input-court-status").value;
      var valid = true;
      if (!name) {
        this.setCourtFieldError("input-court-name", this.t("fieldRequired"));
        valid = false;
      }
      var duplicateName = this.courts.some(function (court) {
        return court.id !== existingId && court.name.trim().toLowerCase() === name.toLowerCase();
      });
      if (name && duplicateName) {
        this.setCourtFieldError("input-court-name", "يوجد ملعب آخر بهذا الاسم.");
        valid = false;
      }
      if (!["5v5", "6v6", "7v7", "11v11", "Other"].includes(format)) {
        this.setCourtFieldError("input-court-format", this.t("fieldRequired"));
        valid = false;
      }
      if (!["عشب صناعي احترافي", "عشب صناعي عادي", "عشب هجين", "نجيل طبيعي", "Other"]
        .includes(surface)) {
        this.setCourtFieldError("input-court-surface", this.t("fieldRequired"));
        valid = false;
      }
      if (!Number.isInteger(rate) || rate < 1) {
        this.setCourtFieldError("court-rate", "أدخل سعرًا صحيحًا أكبر من صفر.");
        valid = false;
      }
      if (!["Active", "Maintenance"].includes(status)) valid = false;
      if (!valid) {
        return;
      }
      var existingCourt = existingId ? this.getCourt(existingId) : null;
      var futureBookings = existingId ? this.bookings.filter(function (booking) {
        return booking.courtId === existingId && booking.status !== "Cancelled" &&
          new Date(SharedHelpers.bookingStartAt(booking)).getTime() > Date.now();
      }) : [];
      var shouldWarnMaintenance = existingCourt && existingCourt.status !== "Maintenance" &&
        status === "Maintenance" && futureBookings.length;
      var self = this;
      var saveCourt = function () {
        var formatOriginal = format === "Other"
          ? (document.getElementById("input-court-format").dataset.originalValue || "")
          : "";
        var surfaceOriginal = surface === "Other"
          ? (document.getElementById("input-court-surface").dataset.originalValue || "")
          : "";
        var court = {
          id: existingId || self.generateId("ملعب", self.courts),
          name: name,
          format: format,
          surface: surface,
          rate: rate,
          status: status
        };
        if (formatOriginal) court.formatOriginal = formatOriginal;
        if (surfaceOriginal) court.surfaceOriginal = surfaceOriginal;
        if (existingId) {
          var index = self.courts.findIndex(function (item) { return item.id === existingId; });
          if (index < 0) {
            self.showAlert("court-alert-box", self.t("alertRequired"), true);
            return;
          }
          self.courts[index] = court;
        } else {
          self.courts.push(court);
        }
        self.saveData();
        self.populateCourtSelects();
        self.resetCourtForm();
        self.renderAdmin();
        self.renderHome();
        self.closeCourtDialog();
        SharedHelpers.toast(self.t(existingId ? "alertCourtUpdated" : "alertCourtAdded"));
      };
      if (shouldWarnMaintenance) {
        SharedHelpers.confirm("يوجد " + this.formatNumber(futureBookings.length) +
          " حجوزات مستقبلية لهذا الملعب. هل تريد تحويله إلى صيانة؟")
          .then(function (confirmed) { if (confirmed) saveCourt(); });
      } else {
        saveCourt();
      }
    },

    deleteCourt: function (id) {
      var self = this;
      var court = this.getCourt(id);
      if (!court) return;
      SharedHelpers.confirm("هل تريد حذف الملعب «" + court.name + "»؟").then(function (confirmed) {
        if (!confirmed) return;
        var linkedBookings = self.bookings.filter(function (booking) {
          return booking.courtId === id && booking.status !== "Cancelled";
        });
        if (linkedBookings.length) {
          SharedHelpers.toast("لا يمكن حذف «" + court.name + "» لأن لديه " +
            self.formatNumber(linkedBookings.length) + " حجوزات.", "تحويله إلى صيانة", function () {
            self.setCourtToMaintenance(id);
          });
          return;
        }
        var index = self.courts.findIndex(function (item) { return item.id === id; });
        if (index < 0) return;
        var deleted = self.courts.splice(index, 1)[0];
        self.saveData();
        if (document.getElementById("edit-court-id").value === id) self.resetCourtForm();
        self.populateCourtSelects();
        self.renderAdmin();
        self.renderHome();
        SharedHelpers.toast(self.t("alertCourtDeleted"), self.t("undo"), function () {
          if (self.courts.some(function (item) { return item.id === deleted.id; })) return;
          self.courts.splice(Math.min(index, self.courts.length), 0, deleted);
          self.saveData();
          self.populateCourtSelects();
          self.renderAdmin();
          self.renderHome();
          SharedHelpers.toast(self.t("alertCourtRestored"));
        });
      });
    },

    setCourtToMaintenance: function (id) {
      var self = this;
      var court = this.getCourt(id);
      if (!court) return;
      var futureBookings = this.bookings.filter(function (booking) {
        return booking.courtId === id && booking.status !== "Cancelled" &&
          new Date(SharedHelpers.bookingStartAt(booking)).getTime() > Date.now();
      });
      var update = function () {
        court.status = "Maintenance";
        self.saveData();
        self.populateCourtSelects();
        self.renderAdmin();
        self.renderHome();
        SharedHelpers.toast(self.t("alertCourtMaintenance"));
      };
      if (futureBookings.length) {
        SharedHelpers.confirm("يوجد " + this.formatNumber(futureBookings.length) +
          " حجوزات مستقبلية لهذا الملعب. هل تريد تحويله إلى صيانة؟")
          .then(function (confirmed) { if (confirmed) update(); });
      } else {
        update();
      }
    },

    restoreDemoData: function () {
      var self = this;
      SharedHelpers.confirm(this.t("confirmRestore")).then(function (confirmed) {
        if (!confirmed) return;
        self.courts = self.getDefaultCourts();
        self.bookings = self.getDefaultBookings();
        self.saveData();
        self.populateCourtSelects();
        self.resetBookingForm();
        self.resetCourtForm();
        SharedHelpers.toast(self.t("alertDemoLoaded"));
        self.renderAdmin();
        self.renderHome();
      });
    },

    clearAllBookings: function () {
      var self = this;
      SharedHelpers.confirm(this.t("confirmClear")).then(function (confirmed) {
        if (!confirmed) return;
        self.bookings = [];
        self.saveData();
        self.resetBookingForm();
        SharedHelpers.toast(self.t("alertCleared"));
        self.renderAdmin();
        self.renderHome();
      });
    },

    load: function () {
      var page = document.body.getAttribute("data-page");
      this.loadData();
      this.applyText();
      document.querySelectorAll("[data-current-year]").forEach(function (node) {
        node.textContent = String(new Date().getFullYear());
      });
      var bookingDate = document.getElementById("booking-date");
      if (bookingDate) {
        bookingDate.value = this.getOperatingTodayISO();
        bookingDate.min = this.getOperatingTodayISO();
      }
      var availabilityDate = document.getElementById("availability-date");
      if (availabilityDate) {
        availabilityDate.value = this.getTodayISO();
        availabilityDate.min = this.getTodayISO();
      }
      if (page === "admin") {
        this.populateCourtSelects();
        this.updateBookingPrice();
        this.renderAdmin();
      } else if (page === "home") {
        this.renderHome();
      } else if (page === "team") {
        this.renderTeam();
      }
    },

    events: function () {
      var self = this;
      var loginForm = document.getElementById("admin-login-form");
      if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
          event.preventDefault();
          if (!loginForm.reportValidity()) return;
          var email = document.getElementById("admin-email").value.trim();
          localStorage.setItem("tamas_admin_name", email);
          localStorage.setItem("tamas_admin_session", "active");
          self.renderSiteHeader();
          window.location.assign("admin.html");
        });
      }

      if (document.body.dataset.page === "admin") {
        window.history.pushState({ adminOnly: true }, "", window.location.href);
        window.addEventListener("popstate", function () {
          if (localStorage.getItem("tamas_admin_session") === "active") {
            window.history.pushState({ adminOnly: true }, "", window.location.href);
          }
        });
      }

      var siteHeader = document.getElementById("site-header");
      if (siteHeader) {
        siteHeader.addEventListener("click", function (event) {
          var actionElement = event.target.closest("[data-action]");
          if (!actionElement || !siteHeader.contains(actionElement)) {
            var link = event.target.closest("a[href]");
            if (link && siteHeader.contains(link)) self.closeSiteMenu(false);
            return;
          }
          var action = actionElement.getAttribute("data-action");
          if (action === "toggle-menu") {
            if (actionElement.getAttribute("aria-expanded") === "true") {
              self.closeSiteMenu(true);
            } else {
              self.openSiteMenu();
            }
          } else if (action === "toggle-tools") {
            var panel = document.getElementById("header-tools-panel");
            var open = actionElement.getAttribute("aria-expanded") === "true";
            actionElement.setAttribute("aria-expanded", String(!open));
            panel.classList.toggle("open", !open);
          } else if (action === "restore-demo") {
            self.closeSiteMenu(false);
            self.restoreDemoData();
          } else if (action === "clear-bookings") {
            self.closeSiteMenu(false);
            self.clearAllBookings();
          } else if (action === "logout") {
            self.closeSiteMenu(false);
            localStorage.removeItem("tamas_admin_session");
            localStorage.removeItem("tamas_admin_name");
            self.renderSiteHeader();
            window.location.assign("index.html");
          } else if (actionElement.matches("a")) {
            self.closeSiteMenu(false);
          }
        });

        document.addEventListener("click", function (event) {
          var menuToggle = document.getElementById("site-menu-toggle");
          var nav = document.getElementById("primary-nav");
          if (!menuToggle || menuToggle.getAttribute("aria-expanded") !== "true") return;
          if (siteHeader.contains(event.target) &&
              (nav.contains(event.target) || menuToggle.contains(event.target))) return;
          self.closeSiteMenu(false);
        });

        document.addEventListener("click", function (event) {
          var tools = siteHeader.querySelector(".header-tools");
          var panel = document.getElementById("header-tools-panel");
          if (tools && panel && panel.classList.contains("open") &&
              !tools.contains(event.target)) {
            self.closeSiteMenu(false);
          }
        });

        document.addEventListener("keydown", function (event) {
          var menuToggle = document.getElementById("site-menu-toggle");
          var nav = document.getElementById("primary-nav");
          if (!menuToggle || !nav) return;
          if (event.key === "Escape") {
            var toolsToggle = siteHeader.querySelector('[data-action="toggle-tools"]');
            if (toolsToggle && toolsToggle.getAttribute("aria-expanded") === "true") {
              self.closeSiteMenu(false);
              toolsToggle.focus();
            } else if (menuToggle.getAttribute("aria-expanded") === "true") {
              self.closeSiteMenu(true);
            }
            return;
          }
          if (event.key !== "Tab" || menuToggle.getAttribute("aria-expanded") !== "true") return;
          var items = Array.prototype.slice.call(
            nav.querySelectorAll('a[href], button:not([disabled])')
          ).filter(function (element) { return element.getClientRects().length > 0; });
          if (!items.length) return;
          var first = items[0];
          var last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        });

        window.addEventListener("resize", function () {
          if (window.innerWidth >= 900) self.closeSiteMenu(false);
        });
      }

      var availabilityDate = document.getElementById("availability-date");
      if (availabilityDate) {
        availabilityDate.addEventListener("change", function () { self.renderHome(); });
      }

      if (document.body.dataset.page !== "admin") return;

      var bookingDialog = document.getElementById("booking-dialog");
      bookingDialog.addEventListener("close", function () {
        document.documentElement.classList.remove("booking-modal-open");
        self.restoreBookingDialogFocus();
      });
      bookingDialog.addEventListener("click", function (event) {
        if (event.target === bookingDialog) self.closeBookingDialog();
      });
      bookingDialog.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          event.preventDefault();
          self.closeBookingDialog();
        }
      });
      var openBookingButton = document.getElementById("btn-new-booking");
      if (openBookingButton) {
        openBookingButton.addEventListener("click", function () {
          self.resetBookingForm();
          self.openBookingDialog(openBookingButton);
        });
      }
      document.getElementById("btn-close-booking").addEventListener("click", function () {
        self.closeBookingDialog();
      });
      document.getElementById("btn-cancel-booking").addEventListener("click", function () {
        self.resetBookingForm();
        self.closeBookingDialog();
      });
      document.getElementById("btn-submit").addEventListener("click", function () {
        document.getElementById("booking-form").requestSubmit();
      });
      var confirmCancel = document.getElementById("confirm-cancel");
      var confirmAccept = document.getElementById("confirm-accept");
      if (confirmCancel && confirmAccept) {
        confirmCancel.addEventListener("click", function () {
          document.getElementById("confirm-dialog").close("cancel");
        });
        confirmAccept.addEventListener("click", function () {
          document.getElementById("confirm-dialog").close("confirm");
        });
      }

      var bookingForm = document.getElementById("booking-form");
      if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) { self.handleBookingSubmit(event); });
        ["search-input"].forEach(function (id) {
          document.getElementById(id).addEventListener("input", function () { self.renderBookingsTable(); });
        });
        ["filter-court", "filter-status", "filter-date"].forEach(function (id) {
          document.getElementById(id).addEventListener("change", function () {
            if (id === "filter-date") {
              self.bookingDateChip = document.getElementById(id).value ? "custom" : "all";
            }
            self.renderBookingsTable();
          });
        });
        var resetFilters = function () {
          document.getElementById("search-input").value = "";
          document.getElementById("filter-court").value = "ALL";
          document.getElementById("filter-status").value = "ALL";
          document.getElementById("filter-date").value = "";
          self.bookingDateChip = "all";
          self.renderBookingsTable();
        };
        document.getElementById("btn-reset-filters").addEventListener("click", resetFilters);
        document.getElementById("btn-empty-reset").addEventListener("click", resetFilters);
        document.querySelectorAll("[data-date-chip]").forEach(function (chip) {
          chip.addEventListener("click", function () {
            var value = chip.getAttribute("data-date-chip");
            self.bookingDateChip = value;
            var today = SharedHelpers.dateFromISODate(self.getOperatingTodayISO());
            if (value === "today") {
              document.getElementById("filter-date").value = SharedHelpers.dateKey(today);
            } else if (value === "tomorrow") {
              today.setDate(today.getDate() + 1);
              document.getElementById("filter-date").value = SharedHelpers.dateKey(today);
            } else {
              document.getElementById("filter-date").value = "";
            }
            self.renderBookingsTable();
          });
        });
        ["court-name", "duration-hours"].forEach(function (id) {
          document.getElementById(id).addEventListener("change", function () {
            self.clearBookingFieldError(id);
            self.updateBookingPrice();
            self.updateBookingAvailability();
          });
        });
        document.getElementById("booking-date").addEventListener("change", function (event) {
          if (event.target.value < self.getOperatingTodayISO()) {
            event.target.value = self.getOperatingTodayISO();
          }
          if (self.isValidDate(event.target.value)) self.clearBookingFieldError("booking-date");
          self.updateBookingAvailability();
        });
        document.getElementById("booking-status").addEventListener("change", function () {
          self.clearBookingFieldError("booking-status");
          self.updateBookingAvailability();
        });
        document.getElementById("customer-name").addEventListener("input", function (event) {
          if (event.target.value.trim()) self.clearBookingFieldError("customer-name");
        });
        document.getElementById("customer-phone").addEventListener("input", function (event) {
          var normalized = SharedHelpers.normalizePhone(event.target.value).slice(0, 11);
          if (event.target.value !== normalized) event.target.value = normalized;
          if (/^01[0125]\d{8}$/.test(normalized)) {
            self.clearBookingFieldError("customer-phone");
          }
        });
        document.getElementById("booking-free-hours").addEventListener("click", function (event) {
          var button = event.target.closest("button[data-time]");
          if (!button || button.disabled) return;
          document.getElementById("start-time").value = button.getAttribute("data-time");
          self.clearBookingFieldError("start-time");
          self.updateBookingAvailability();
        });
        document.getElementById("bookings-tbody").addEventListener("click", function (event) {
          var button = event.target.closest("button[data-booking-action]");
          if (!button) return;
          if (button.getAttribute("data-booking-action") === "edit") {
            self.populateBookingEdit(button.getAttribute("data-id"), button);
          } else {
            self.deleteBooking(button.getAttribute("data-id"));
          }
        });
      }

      var courtForm = document.getElementById("court-form");
      if (courtForm) {
        courtForm.addEventListener("submit", function (event) { self.handleCourtSubmit(event); });
        document.getElementById("btn-save-court").addEventListener("click", function () {
          courtForm.requestSubmit();
        });
        var openCourtButton = document.getElementById("btn-new-court");
        var openCourtFromEmpty = document.getElementById("btn-courts-empty-add");
        [openCourtButton, openCourtFromEmpty].forEach(function (button) {
          button.addEventListener("click", function () {
          self.resetCourtForm();
            self.openCourtDialog(button);
          });
        });
        var courtDialog = document.getElementById("court-dialog");
        courtDialog.addEventListener("close", function () {
          document.documentElement.classList.remove("booking-modal-open");
          self.restoreCourtDialogFocus();
        });
        courtDialog.addEventListener("click", function (event) {
          if (event.target === courtDialog) self.closeCourtDialog();
        });
        courtDialog.addEventListener("keydown", function (event) {
          if (event.key === "Escape") {
            event.preventDefault();
            self.closeCourtDialog();
          }
        });
        document.getElementById("btn-close-court").addEventListener("click", function () {
          self.resetCourtForm();
          self.closeCourtDialog();
        });
        document.getElementById("btn-cancel-court").addEventListener("click", function () {
          self.resetCourtForm();
          self.closeCourtDialog();
        });
        document.getElementById("search-court-input").addEventListener("input", function () {
          self.renderCourtsTable();
        });
        document.getElementById("filter-court-status").addEventListener("change", function () {
          self.renderCourtsTable();
        });
        document.getElementById("btn-courts-reset-filters").addEventListener("click", function () {
          document.getElementById("search-court-input").value = "";
          document.getElementById("filter-court-status").value = "ALL";
          self.renderCourtsTable();
        });
        document.getElementById("courts-tbody").addEventListener("click", function (event) {
          var button = event.target.closest("button[data-court-action]");
          if (!button) return;
          if (button.getAttribute("data-court-action") === "edit") {
            self.populateCourtEdit(button.getAttribute("data-id"), button);
          } else {
            self.deleteCourt(button.getAttribute("data-id"));
          }
        });
      }

      var bookingsTab = document.getElementById("tab-btn-bookings");
      var courtsTab = document.getElementById("tab-btn-courts");
      if (bookingsTab && courtsTab) {
        bookingsTab.addEventListener("click", function () {
          bookingsTab.classList.add("active");
          bookingsTab.setAttribute("aria-selected", "true");
          courtsTab.classList.remove("active");
          courtsTab.setAttribute("aria-selected", "false");
          document.getElementById("section-bookings").classList.remove("hidden");
          document.getElementById("section-courts").classList.add("hidden");
          document.getElementById("booking-stats").classList.remove("hidden");
          document.getElementById("court-stats").classList.add("hidden");
        });
        courtsTab.addEventListener("click", function () {
          courtsTab.classList.add("active");
          courtsTab.setAttribute("aria-selected", "true");
          bookingsTab.classList.remove("active");
          bookingsTab.setAttribute("aria-selected", "false");
          document.getElementById("section-courts").classList.remove("hidden");
          document.getElementById("section-bookings").classList.add("hidden");
          document.getElementById("booking-stats").classList.add("hidden");
          document.getElementById("court-stats").classList.remove("hidden");
        });
      }

    },

    start: function () {
      this.renderSiteHeader();
      this.load();
      this.renderSiteHeader();
      this.events();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    TamasApp.start();
  });
})();
