/* Public forms: acknowledge success only after the API confirms persistence. */
(function () {
  "use strict";
  var retries = new WeakMap();
  var demo = location.hostname.endsWith(".github.io");
  function fa() {
    return document.documentElement.lang === "fa";
  }
  function label(a, b) {
    return fa() ? a : b;
  }
  function uuid() {
    return crypto.randomUUID();
  }
  function status(form, message, error) {
    var node = form.querySelector(".api-status");
    if (!node) {
      node = document.createElement("p");
      node.className = "api-status";
      node.setAttribute("role", "status");
      node.setAttribute("aria-live", "polite");
      form.appendChild(node);
    }
    node.textContent = message;
    node.classList.toggle("api-error", !!error);
  }
  async function send(path, payload, files, form) {
    if (demo)
      throw new Error(label(
        "ثبت آنلاین در نسخهٔ نمایشی فعال نیست. اطلاعات واردشده در فرم باقی مانده است.",
        "Online submission is unavailable on this demo. Your entries remain in the form.",
      ));
    var fingerprint =
      JSON.stringify(payload) +
      (files || [])
        .map(function (f) {
          return f.name + ":" + f.size + ":" + f.lastModified;
        })
        .join("|");
    var retry = retries.get(form);
    if (!retry || retry.fingerprint !== fingerprint) {
      retry = { fingerprint: fingerprint, key: uuid() };
      retries.set(form, retry);
    }
    var headers = { "Idempotency-Key": retry.key },
      body;
    if (files && files.length) {
      body = new FormData();
      body.append("payload", JSON.stringify(payload));
      files.forEach(function (f) {
        body.append("files", f, f.name);
      });
    } else {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(payload);
    }
    var controller = new AbortController(),
      timer = setTimeout(function () {
        controller.abort();
      }, 45000);
    try {
      var response = await fetch("/api/" + path, {
        method: "POST",
        headers: headers,
        body: body,
        signal: controller.signal,
        credentials: "omit",
      });
      var result = await response.json().catch(function () {
        return {};
      });
      if ([404, 405, 502, 503, 504].includes(response.status))
        throw new Error(
          label(
            "سرور ثبت درخواست در دسترس نیست. اطلاعات پاک نشده‌اند؛ بعداً تلاش کنید.",
            "The submission service is unavailable. Your input is preserved; please retry later.",
          ),
        );
      if (!response.ok)
        throw new Error(
          response.status === 429
            ? label(
                "تعداد درخواست‌ها زیاد است؛ بعداً تلاش کنید.",
                "Too many requests. Try again later.",
              )
            : label(
                "ثبت نشد. اطلاعات، رضایت و محدودیت پیوست‌ها را بررسی کنید و دوباره تلاش کنید.",
                "Not saved. Check the fields, consent and attachment limits, then try again.",
              ),
        );
      const confirmed = result && (path === "newsletter"
        ? result.ok === true && result.status === "request_recorded"
        : result.stored === true && result.reference);
      if (!confirmed)
        throw new Error(label("ثبت درخواست تأیید نشد. اطلاعات فرم حفظ شده است.", "Submission was not confirmed. Your entries are preserved."));
      return result;
    } catch (error) {
      if (error instanceof TypeError || error.name === "AbortError")
        throw new Error(
          label(
            "ارتباط با سرور برقرار نشد. اطلاعات پاک نشده‌اند؛ دوباره تلاش کنید.",
            "The server could not be reached. Your input is preserved; please retry.",
          ),
        );
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
  async function subscribe(form) {
    if (!form.reportValidity()) return;
    var button = form.querySelector("button");
    button.disabled = true;
    try {
      await send(
        "newsletter",
        {
          email: form.querySelector("input[type=email]").value,
          consent: form.querySelector("[name=consent]").checked,
          website: form.querySelector("[name=website]").value,
        },
        null,
        form,
      );
      status(
        form,
        label(
          "درخواست عضویت ثبت شد؛ ایمیل تأیید خودکار ارسال نمی‌شود.",
          "Subscription request recorded. No automatic confirmation email is sent.",
        ),
        false,
      );
    } catch (error) {
      status(form, error.message, true);
    } finally {
      button.disabled = false;
    }
  }
  window.BEHINTECH_API = { send: send, subscribe: subscribe, status: status };
  document.addEventListener("DOMContentLoaded", function () {
    if (demo) setTimeout(function () {
      document.querySelectorAll("#contactForm, #rfqForm, #nlForm").forEach(function (form) {
        const notice = document.createElement("p");
        notice.className = "api-status";
        notice.textContent = label(
          "این نسخه برای نمایش است. ارسال آنلاین فرم فعال نیست.",
          "Demo site. Online submission is unavailable.",
        );
        form.prepend(notice);
      });
    });
    var form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var button = form.querySelector("button[type=submit]");
      button.disabled = true;
      try {
        var value = function (name) {
          return form.elements.namedItem(name).value;
        };
        var result = await send(
          "contact",
          {
            name: value("name"),
            email: value("email"),
            phone: value("phone"),
            company: value("company"),
            subject: value("subject"),
            message: value("message"),
            language: fa() ? "fa" : "en",
            consent: form.elements.namedItem("consent").checked,
            website: value("website"),
          },
          null,
          form,
        );
        status(
          form,
          label(
            "پیام در سرور ثبت شد. شماره پیگیری: ",
            "Message stored. Reference: ",
          ) + result.reference,
          false,
        );
      } catch (error) {
        status(form, error.message, true);
      } finally {
        button.disabled = false;
      }
    });
  });
})();
