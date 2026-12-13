/* Same-origin cookie session; no credentials or access tokens in localStorage. */
"use strict";
const $ = (id) => document.getElementById(id),
  el = (tag, text) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    return n;
  };
let language = localStorage.getItem("behin-admin-language") || "fa",
  session = null,
  state = null,
  tab = "submissions",
  offset = 0,
  dirty = false,
  selected = null,
  saveEntity = null;
const l = (fa, en) => (language === "fa" ? fa : en);
function translate() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  document
    .querySelectorAll("[data-fa]")
    .forEach((n) => (n.textContent = n.dataset[language]));
}
function notice(message, error = false) {
  $("notice").textContent = message;
  $("notice").classList.toggle("error", error);
}
async function api(path, options = {}) {
  const headers = {
    ...(options.body && !(options.body instanceof FormData)
      ? { "Content-Type": "application/json" }
      : {}),
    ...(session ? { "X-CSRF-Token": session.csrf } : {}),
  };
  const res = await fetch("/api" + path, {
    ...options,
    headers,
    credentials: "same-origin",
  });
  const data = await res.json();
  if (!res.ok) {
    if (res.status === 401 && path !== "/auth/login") showLogin();
    throw new Error(
      data.error + (data.fields ? " / " + data.fields.join(", ") : ""),
    );
  }
  return data;
}
const action = (fn) => async (event) => {
  const button = event?.currentTarget;
  if (button) button.disabled = true;
  try {
    await fn(event);
  } catch (e) {
    notice(e.message, true);
  } finally {
    if (button) button.disabled = false;
  }
};
function button(text, fn, className = "") {
  const n = el("button", text);
  n.type = "button";
  n.className = className;
  n.addEventListener("click", action(fn));
  return n;
}
function showLogin() {
  session = null;
  $("login").hidden = false;
  $("workspace").hidden = true;
  $("logout").hidden = true;
}
function showWorkspace() {
  $("login").hidden = true;
  $("workspace").hidden = false;
  $("logout").hidden = false;
  $("identity").textContent = session.email;
}
function markDirty() {
  dirty = true;
  $("publish").disabled = true;
  $("revision").textContent = l("تغییرات ذخیره‌نشده", "Unsaved changes");
}
function field(parent, label, value, type = "text") {
  const group = el("div"),
    id = "field-" + crypto.randomUUID(),
    caption = el("label", label);
  caption.htmlFor = id;
  const input = el(type === "textarea" ? "textarea" : "input");
  input.id = id;
  if (type !== "textarea") input.type = type;
  input.value = value ?? "";
  group.append(caption, input);
  parent.append(group);
  return input;
}
function listItem(label, fn) {
  const b = button(label, fn, "list-item");
  $("sidebar").append(b);
  return b;
}
async function switchTab(next) {
  if (
    dirty &&
    !confirm(
      l("تغییرات ذخیره نشده‌اند. خارج می‌شوید؟", "Discard unsaved changes?"),
    )
  )
    return;
  dirty = false;
  saveEntity = null;
  selected = null;
  tab = next;
  offset = 0;
  await render();
}
async function loadState() {
  state = await api("/admin/catalog");
  dirty = false;
  $("revision").textContent =
    l("پیش‌نویس ", "Draft ") +
    state.revision +
    " / " +
    l("منتشرشده ", "Published ") +
    state.publishedRevision;
  $("publish").disabled = false;
}
async function render() {
  $("sidebar").replaceChildren();
  $("detail").replaceChildren();
  $("cmsActions").hidden = !["catalog", "content"].includes(tab);
  $("paging").hidden = ["catalog", "content"].includes(tab);
  document
    .querySelectorAll("[data-tab]")
    .forEach((n) =>
      n.setAttribute("aria-current", String(n.dataset.tab === tab)),
    );
  if (["catalog", "content"].includes(tab)) {
    await loadState();
    if (tab === "catalog") catalog();
    else content();
    return;
  }
  const path =
    tab === "submissions"
      ? "/admin/submissions"
      : tab === "newsletter"
        ? "/admin/newsletter"
        : "/admin/audit";
  const data = await api(path + "?offset=" + offset + "&limit=25");
  $("pageNumber").textContent = String(Math.floor(offset / 25) + 1);
  $("previous").disabled = offset === 0;
  $("next").disabled = data.items.length < 25;
  if (!data.items.length)
    $("detail").textContent = l("موردی ثبت نشده است.", "No records yet.");
  for (const row of data.items) {
    if (tab === "submissions")
      listItem(row.reference + " · " + row.kind + " · " + row.status, () =>
        submission(row.id),
      );
    else if (tab === "newsletter")
      listItem(row.email + " · " + row.status, () => newsletter(row));
    else {
      const p = el(
        "p",
        row.created_at + " · " + row.action + " · " + row.target,
      );
      $("detail").append(p);
    }
  }
  if (tab === "submissions" && data.items.length)
    await submission(data.items[0].id);
}
async function submission(id) {
  const row = await api("/admin/submissions/" + id),
    box = $("detail");
  box.replaceChildren(
    el("h2", row.reference),
    el("p", row.created_at),
    el("pre", JSON.stringify(row.payload, null, 2)),
  );
  for (const file of row.attachments) {
    const a = el("a", file.name + " (" + Math.ceil(file.size / 1024) + " KB)");
    a.className = "attachment";
    a.href = "/api/admin/attachments/" + file.id;
    a.download = "";
    box.append(a);
  }
  const select = el("select");
  select.setAttribute("aria-label", l("وضعیت درخواست", "Request status"));
  for (const status of ["new", "in_progress", "closed", "spam"]) {
    const o = el("option", status);
    o.value = status;
    select.append(o);
  }
  select.value = row.status;
  box.append(el("label", l("وضعیت", "Status")), select);
  const notes = field(
    box,
    l("یادداشت داخلی", "Internal notes"),
    row.notes,
    "textarea",
  );
  const tools = el("div");
  tools.className = "toolbar";
  tools.append(
    button(l("ذخیره وضعیت", "Save status"), async () => {
      await api("/admin/submissions/" + id, {
        method: "PATCH",
        body: JSON.stringify({ status: select.value, notes: notes.value }),
      });
      notice(l("ذخیره شد.", "Saved."));
    }),
    button(
      l("حذف درخواست و پیوست‌ها", "Delete request and files"),
      async () => {
        if (confirm(l("حذف دائمی؟", "Permanently delete?"))) {
          await api("/admin/submissions/" + id, { method: "DELETE" });
          await render();
        }
      },
      "danger",
    ),
  );
  box.append(tools);
}
function newsletter(row) {
  const box = $("detail");
  box.replaceChildren(
    el("h2", row.email),
    el("p", l("زمان رضایت: ", "Consent recorded: ") + row.consent_at),
    el(
      "p",
      l(
        "هیچ ایمیل تأییدی خودکار ارسال نمی‌شود. تأیید وضعیت به‌معنای تأیید مالکیت ایمیل نیست.",
        "No automatic email is sent. Manual approval does not verify email ownership.",
      ),
    ),
  );
  for (const status of ["pending", "approved", "unsubscribed"])
    box.append(
      button(status, async () => {
        await api("/admin/newsletter/" + row.id, {
          method: "PATCH",
          body: JSON.stringify({ status }),
        });
        notice(l("ذخیره شد.", "Saved."));
        await render();
      }),
    );
  box.append(
    button(
      l("حذف دائمی", "Delete permanently"),
      async () => {
        if (confirm(l("حذف دائمی؟", "Delete permanently?"))) {
          await api("/admin/newsletter/" + row.id, { method: "DELETE" });
          await render();
        }
      },
      "danger",
    ),
  );
}
const labels = {
  products: ["محصولات", "Products"],
  grades: ["گریدها", "Grades"],
  families: ["خانواده‌های عرضه", "Supply families"],
  standards: ["استانداردها", "Standards"],
  industries: ["کاربردها", "Applications"],
  alloys: ["آلیاژها", "Alloys"],
  grade_reference: ["جدول مرجع", "Reference table"],
  standards_master: ["مراجع استاندارد", "Standard references"],
};
function catalog() {
  const choose = el("select");
  choose.setAttribute("aria-label", l("مجموعه", "Collection"));
  for (const [key, value] of Object.entries(labels)) {
    const o = el("option", l(...value));
    o.value = key;
    choose.append(o);
  }
  $("sidebar").append(choose);
  const filter = el("input");
  filter.placeholder = l("جست‌وجوی نام / شناسه", "Search name / ID");
  filter.setAttribute("aria-label", filter.placeholder);
  $("sidebar").append(filter);
  const list = el("div");
  $("sidebar").append(list);
  const renderList = () => {
    list.replaceChildren();
    const key = choose.value;
    state.catalog[key].forEach((record, index) => {
      const label =
        record.id +
        " · " +
        (record.fa || record.name || record.code || record.grade || index);
      if (label.toLowerCase().includes(filter.value.toLowerCase()))
        list.append(button(label, () => editRecord(key, index)));
    });
  };
  choose.addEventListener(
    "change",
    action(() => {
      if (saveEntity) saveEntity();
      saveEntity = null;
      renderList();
      $("detail").replaceChildren();
    }),
  );
  filter.addEventListener("input", renderList);
  renderList();
  $("sidebar").append(
    button(l("افزودن رکورد", "Add record"), () => {
      const key = choose.value;
      let record;
      if (key === "products")
        record = {
          id: "PRD-" + Date.now(),
          name: "",
          fa: "",
          cat: "",
          cat_fa: "",
          img: "products/prd-001.jpg",
          std: "",
          grades: [],
          family: state.catalog.families[0]?.id || "",
          desc_en: "",
          desc_fa: "",
          dims: "",
          status: "subject_to_confirmation",
        };
      else if (key === "families")
        record = {
          id: "family-" + Date.now(),
          name: "",
          fa: "",
          tag: "",
          image: "products/prd-001.jpg",
          products: [],
        };
      else if (key === "grades")
        record = {
          id: "GRD-" + Date.now(),
          code: "",
          fa: "",
          designation: "",
          uns: "",
          type: "",
          density: null,
          uts: null,
          ys: null,
          elong: null,
          composition: "",
          apps_en: "",
          apps_fa: "",
          stds: [],
          heat: "",
          color: "#173454",
        };
      else if (key === "standards")
        record = {
          id: "STD-" + Date.now(),
          code: "",
          title: "",
          fa: "",
          scope: "",
          scope_fa: "",
          edition: "",
          products: [],
          note: "",
        };
      else if (key === "industries")
        record = {
          id: "IND-" + Date.now(),
          name: "",
          fa: "",
          icon: "",
          desc_en: "",
          desc_fa: "",
          grades: [],
          stds: [],
        };
      else record = { name: "", fa: "" };
      state.catalog[key].push(record);
      markDirty();
      renderList();
      editRecord(key, state.catalog[key].length - 1);
    }),
  );
}
function editRecord(collection, index) {
  if (saveEntity) saveEntity();
  const record = state.catalog[collection][index],
    box = $("detail");
  box.replaceChildren(
    el("h2", l("ویرایش رکورد", "Edit record") + " / " + collection),
  );
  const grid = el("div");
  grid.className = "field-grid";
  box.append(grid);
  const fields = [];
  const order = [
    "id",
    "name",
    "fa",
    "code",
    "family",
    "cat",
    "cat_fa",
    "img",
    "image",
    "dims",
    "std",
    "grades",
    "desc_en",
    "desc_fa",
  ];
  const entries = Object.entries(record).sort(
    ([a], [b]) =>
      (order.includes(a) ? order.indexOf(a) : 999) -
      (order.includes(b) ? order.indexOf(b) : 999),
  );
  for (const [key, value] of entries) {
    const numeric =
      typeof value === "number" ||
      (value === null && ["density", "uts", "ys", "elong"].includes(key));
    const nested = typeof value === "object" && value !== null;
    const input = field(
      grid,
      key,
      nested ? JSON.stringify(value, null, 2) : value,
      numeric
        ? "number"
        : nested ||
            String(value ?? "").length > 120 ||
            /^(desc_|apps_|scope|composition|note|characteristics)/.test(key)
          ? "textarea"
          : "text",
    );
    if (nested) input.classList.add("json-field");
    if (/_fa$|^fa$/.test(key)) input.dir = "rtl";
    else input.dir = "ltr";
    if (nested || String(value).length > 150)
      input.parentElement.classList.add("wide");
    input.addEventListener("input", markDirty);
    fields.push({
      key,
      input,
      nested,
      type: numeric ? "number" : typeof value,
    });
  }
  saveEntity = () => {
    for (const f of fields) {
      if (f.nested) {
        try {
          record[f.key] = JSON.parse(f.input.value);
        } catch {
          throw new Error(
            l("ساختار JSON نادرست: ", "Invalid JSON field: ") + f.key,
          );
        }
      } else
        record[f.key] =
          f.type === "number"
            ? f.input.value === ""
              ? null
              : Number(f.input.value)
            : f.input.value;
    }
  };
  box.append(
    button(l("ویرایش JSON کامل رکورد", "Edit full record JSON"), () => {
      saveEntity();
      const raw = field(
        box,
        "JSON",
        JSON.stringify(record, null, 2),
        "textarea",
      );
      raw.classList.add("json-field");
      raw.addEventListener("input", markDirty);
      saveEntity = () => {
        const parsed = JSON.parse(raw.value);
        if (!parsed || Array.isArray(parsed) || typeof parsed !== "object")
          throw new Error("A JSON object is required");
        state.catalog[collection][index] = parsed;
      };
    }),
  );
  box.append(
    el(
      "p",
      l(
        "فیلدهای آرایه‌ای باید JSON معتبر باشند؛ شناسهٔ گرید/خانواده باید موجود باشد. حذف رکوردهای ارجاع‌شده تا اصلاح ارجاع‌ها رد می‌شود.",
        "Array fields must be valid JSON. Referenced grade/family IDs must exist. Fix references before deleting records.",
      ),
    ),
  );
  box.append(
    button(
      l("حذف رکورد از پیش‌نویس", "Remove record from draft"),
      () => {
        if (confirm(l("حذف از پیش‌نویس؟", "Remove from draft?"))) {
          state.catalog[collection].splice(index, 1);
          saveEntity = null;
          markDirty();
          $("sidebar").replaceChildren();
          catalog();
          box.replaceChildren(
            el(
              "p",
              l(
                "از پیش‌نویس حذف شد؛ ذخیره کنید.",
                "Removed from draft; save to persist.",
              ),
            ),
          );
        }
      },
      "danger",
    ),
  );
}
function content() {
  const search = el("input");
  search.placeholder = l("جست‌وجوی کلید یا متن", "Search key or text");
  search.setAttribute("aria-label", search.placeholder);
  $("sidebar").append(search);
  const list = el("div");
  $("sidebar").append(list);
  const keys = [
    ...new Set([
      ...Object.keys(state.content.fa),
      ...Object.keys(state.content.en),
    ]),
  ].sort();
  const show = () => {
    list.replaceChildren();
    keys
      .filter((k) =>
        (k + " " + state.content.fa[k] + " " + state.content.en[k])
          .toLowerCase()
          .includes(search.value.toLowerCase()),
      )
      .slice(0, 120)
      .forEach((key) =>
        list.append(
          button(key, () => {
            if (saveEntity) saveEntity();
            const box = $("detail");
            box.replaceChildren(el("h2", key));
            const fa = field(
                box,
                "فارسی",
                state.content.fa[key] || "",
                "textarea",
              ),
              en = field(
                box,
                "English",
                state.content.en[key] || "",
                "textarea",
              );
            fa.dir = "rtl";
            en.dir = "ltr";
            fa.addEventListener("input", markDirty);
            en.addEventListener("input", markDirty);
            saveEntity = () => {
              state.content.fa[key] = fa.value;
              state.content.en[key] = en.value;
            };
            box.append(
              el(
                "p",
                l(
                  "تنها قالب‌بندی ساده مجاز است. لینک، اسکریپت، استایل و رویدادها در خروجی عمومی حذف می‌شوند.",
                  "Only basic formatting is permitted. Links, scripts, styles and event handlers are stripped from public output.",
                ),
              ),
            );
          }),
        ),
      );
  };
  search.addEventListener("input", show);
  show();
}
$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const b = e.submitter;
  b.disabled = true;
  try {
    session = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: $("email").value,
        password: $("password").value,
      }),
    });
    $("password").value = "";
    notice("");
    showWorkspace();
    await render();
  } catch (error) {
    notice(error.message, true);
  } finally {
    b.disabled = false;
  }
});
$("logout").addEventListener(
  "click",
  action(async () => {
    await api("/auth/logout", { method: "POST", body: "{}" });
    showLogin();
  }),
);
$("lang").addEventListener("click", () => {
  language = language === "fa" ? "en" : "fa";
  localStorage.setItem("behin-admin-language", language);
  translate();
});
document.querySelectorAll("[data-tab]").forEach((n) =>
  n.addEventListener(
    "click",
    action(() => switchTab(n.dataset.tab)),
  ),
);
$("saveDraft").addEventListener(
  "click",
  action(async () => {
    if (saveEntity) saveEntity();
    const saved = await api("/admin/catalog", {
      method: "PUT",
      body: JSON.stringify({
        revision: state.revision,
        catalog: state.catalog,
        content: state.content,
      }),
    });
    state.revision = saved.revision;
    dirty = false;
    $("publish").disabled = false;
    $("revision").textContent =
      l("پیش‌نویس ذخیره شد: ", "Draft saved: ") + saved.revision;
    notice(
      l(
        "ذخیره شد؛ برای نمایش عمومی منتشر کنید.",
        "Saved. Publish to update the public site.",
      ),
    );
  }),
);
$("publish").addEventListener(
  "click",
  action(async () => {
    if (dirty) throw new Error(l("ابتدا ذخیره کنید.", "Save changes first."));
    if (
      confirm(
        l(
          "این نسخه روی سایت منتشر شود؟ PDFها خودکار تغییر نمی‌کنند.",
          "Publish this revision? Static PDFs are not updated automatically.",
        ),
      )
    ) {
      await api("/admin/catalog/publish", {
        method: "POST",
        body: JSON.stringify({ revision: state.revision }),
      });
      notice(
        l(
          "منتشر شد؛ سایت را بازخوانی کنید.",
          "Published. Reload the public site.",
        ),
      );
      state.publishedRevision = state.revision;
      $("revision").textContent =
        l("منتشرشده: ", "Published: ") + state.revision;
    }
  }),
);
$("export").addEventListener(
  "click",
  action(() => {
    if (saveEntity) saveEntity();
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }),
    );
    const a = el("a");
    a.href = url;
    a.download = "BEHINTECH-catalog-draft.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }),
);
$("history").addEventListener(
  "click",
  action(async () => {
    const versions = await api("/admin/catalog/versions");
    $("detail").replaceChildren(
      el("h2", l("نسخه‌های منتشرشده", "Published versions")),
    );
    for (const version of versions.items)
      $("detail").append(
        button(version.revision + " · " + version.created_at, async () => {
          if (
            dirty &&
            !confirm(
              l("تغییرات ذخیره نشده حذف شوند؟", "Discard unsaved edits?"),
            )
          )
            return;
          const old = await api("/admin/catalog/versions/" + version.revision);
          state.catalog = old.catalog;
          state.content = old.content;
          saveEntity = null;
          markDirty();
          notice(
            l(
              "نسخهٔ قبلی به پیش‌نویس محلی بازگردانده شد؛ ذخیره و سپس منتشر کنید.",
              "Previous version loaded into the local draft. Save, then publish.",
            ),
          );
        }),
      );
  }),
);
$("previous").addEventListener(
  "click",
  action(async () => {
    offset = Math.max(0, offset - 25);
    await render();
  }),
);
$("next").addEventListener(
  "click",
  action(async () => {
    offset += 25;
    await render();
  }),
);
addEventListener("beforeunload", (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
});
translate();
api("/auth/session")
  .then(async (data) => {
    session = data;
    showWorkspace();
    await render();
  })
  .catch((error) => {
    showLogin();
    if (error.message !== "Authentication required")
      notice(error.message, true);
  });

$("uploadMedia").addEventListener(
  "click",
  action(async () => {
    const file = $("mediaFile").files[0];
    if (!file) throw new Error(l("تصویر را انتخاب کنید.", "Select an image."));
    if (
      !confirm(
        l(
          "این تصویر عمومی خواهد بود؛ ادامه؟",
          "This image will be public. Continue?",
        ),
      )
    )
      return;
    const form = new FormData();
    form.append("image", file);
    const result = await api("/admin/media", { method: "POST", body: form });
    notice(
      l(
        "تصویر آماده است. این مسیر را در img یا image رکورد وارد کنید: ",
        "Image ready. Use this path in the record img/image field: ",
      ) + result.path,
    );
  }),
);
