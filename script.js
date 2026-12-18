// دالة قصيرة للوصول إلى عناصر HTML بالمعرف.
const $ = id => document.getElementById(id);
// قراءة معلومات الرابط لاختيار المجال أو الكلية.
const params = new URLSearchParams(location.search);

// البحث والتصفية في صفحة الكليات.
if ($("field")) {
  const cards = document.querySelectorAll(".college");
  const field = $("field"), search = $("search");
  if (["tech","engineering","medical","arts"].includes(params.get("field")))
    field.value = params.get("field");
  function filter() {
    let count = 0;
    cards.forEach(card => {
      const match = (field.value === "all" || card.dataset.field === field.value)
        && card.textContent.includes(search.value.trim());
      card.hidden = !match;
      if (match) count++;
    });
    $("count").textContent = "عدد الكليات المعروضة: " + count;
    $("empty").hidden = count !== 0;
  }
  field.addEventListener("change", filter);
  search.addEventListener("input", filter);
  filter();
}

// تعبئة موضوع الاستفسار تلقائياً والتحقق من النموذج.
if ($("contactForm")) {
  const names = {it:"تكنولوجيا المعلومات",engineering:"الهندسة",medicine:"الطب",arts:"الفنون الجميلة"};
  const college = params.get("college");
  if (Object.hasOwn(names, college)) $("subject").value = "استفسار عن كلية " + names[college];
  $("message").addEventListener("input", () => {
    $("remaining").textContent = $("message").value.length + " / 500 حرف";
  });
  $("contactForm").addEventListener("input", () => { $("result").hidden = true; });
  $("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    $("result").textContent = "تم التحقق من الاستفسار بنجاح. لم تُرسل أي بيانات إلى الجامعة.";
    $("result").hidden = false;
  });
}
