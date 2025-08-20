document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault(); // يمنع الفورم من إعادة تحميل الصفحة

    // ممكن تضيفي حفظ البيانات لو تحبي، الآن ننتقل مباشرة
    window.location.href = "select.html";
});