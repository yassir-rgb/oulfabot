const login = require("priyanshu-fca"); // مكتبة تسجيل الدخول
const { writeFileSync } = require("fs");
const { join, resolve } = require("path");
const logger = console.log; // تستخدم console.log لتبسيط الأمور

// مسار ملف appstate.json
const appStateFile = resolve(join(__dirname, "appstate.json"));

try {
    const appState = require(appStateFile); // نقرأ الكوكيز من الملف
    logger("تم العثور على appstate.json ✅");

    // تهيئة بيانات تسجيل الدخول
    const loginData = { appState };

    login(loginData, async (err, api) => {
        if (err) return logger("خطأ في تسجيل الدخول ❌", err);

        logger("تم تسجيل الدخول بنجاح ✅");

        // حفظ appstate.json المحدث بعد تسجيل الدخول
        writeFileSync(appStateFile, JSON.stringify(api.getAppState(), null, 4));
        logger("تم تحديث appstate.json 💾");

        // الآن يمكن استخدام api للتفاعل مع البوت
        // مثال: طباعة اسم الحساب
        const me = await api.getCurrentUserID();
        logger("معرف الحساب:", me);
    });
} catch (error) {
    logger("لم يتم العثور على appstate.json أو حدث خطأ في قراءته ❌", error);
}
