const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

function trackEvent(name, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

document.querySelectorAll("a.btn").forEach((button) => {
  button.addEventListener("click", () => {
    trackEvent("click_cta", { label: button.textContent?.trim() || "cta" });
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const contact = String(formData.get("contact") || "").trim();
  const capital = String(formData.get("capital") || "").trim();

  if (!name || !contact || !capital) {
    message.textContent = "Vui lòng điền đầy đủ thông tin.";
    message.style.color = "#dc2626";
    return;
  }

  trackEvent("submit_form", { capital_range: capital });

  const text = encodeURIComponent(
    `Đăng ký thuê bot Forex\nHọ tên: ${name}\nLiên hệ: ${contact}\nNgân sách: ${capital}`
  );

  message.textContent = "Đã ghi nhận. Đang mở Zalo để gửi thông tin...";
  message.style.color = "#16a34a";

  window.open(`https://zalo.me/0900000000?text=${text}`, "_blank", "noopener,noreferrer");
  form.reset();
});