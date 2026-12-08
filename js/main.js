const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
// CONFIG: edit prices, branches and email settings here
const CFG = {
  owner: "owner@example.com",
  emailjs: {
    service: "",
    tplClient: "",
    tplOwner: "",
    key: "",
  },
  locs: [
    "Capital Branch",
    "Testing Ground Branch",
    "Sasa Branch",
  ],
  plans: [
    {
      id: "daily",
      name: "Daily pass",
      desc: "Pay per visit",
      price: 2000,
    },
    {
      id: "monthly",
      name: "Monthly membership",
      desc: "Unlimited access for 30 days",
      price: 25000,
    },
  ],
  progs: [
    "Gym floor access",
    "Personal Training",
    "Group Aerobics and Dance",
    "Yoga, HIIT and Core",
    "Taekwondo",
    "Spring Shred",
    "Kids and Teens",
  ],
  addons: {
    "Personal Training": { daily: 3000, monthly: 20000 },
  },
};
const b = $(".burger");
b &&
  b.addEventListener("click", () => {
    const o = $("nav").classList.toggle("open");
    b.setAttribute("aria-expanded", o);
  });
const io = new IntersectionObserver(
  (e) =>
    e.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.12 },
);
$$(".rv").forEach((e) => io.observe(e));
const hi = $("#hi");
if (
  hi &&
  !matchMedia("(prefers-reduced-motion:reduce)").matches
)
  addEventListener(
    "scroll",
    () => {
      hi.style.transform = `translateY(${scrollY * 0.15}px)`;
    },
    { passive: true },
  );
$$("[data-n]").forEach((el) => {
  const t = +el.dataset.n,
    o = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      o.disconnect();
      let s = null;
      const f = (ts) => {
        s = s || ts;
        const p = Math.min((ts - s) / 1200, 1);
        el.textContent = Math.floor(t * p);
        p < 1 && requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
  o.observe(el);
});
const ic = (p) =>
  `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICONS = {
  Prices: ic(
    '<circle cx="12" cy="12" r="9"/><path d="M9 7v10M15 7v10M7.5 10.5h9M7.5 13.5h9"/>',
  ),
  Branches: ic(
    '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  ),
  "Free aerobics": ic(
    '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  ),
  "Talk to a person": ic(
    '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5.5 15-5.5 16 0"/>',
  ),
};
// chatbot
const A = {
  Prices:
    "Daily and monthly passes are available. Use the booking page for an instant quote.",
  Branches:
    "We have Capital, Testing Ground and Sasa branches. See the Locations page.",
  "Free aerobics":
    "Free Saturday Aerobics happens on the last Saturday of every month at Sasa. Everyone is welcome.",
  "Talk to a person":
    "Call 07046595985 or WhatsApp 08101355298.",
};
const cb = $("#cb"),
  say = (t, me) => {
    const p = document.createElement("p");
    p.textContent = t;
    me && p.classList.add("me");
    cb.append(p);
    cb.scrollTop = 1e5;
  };
if ($("#chatBtn")) {
  $("#chatBtn").onclick = () => {
    $("#chat").hidden = false;
    if (!cb.children.length)
      say("Hi! What can I help you with?");
  };
  $("#chatX").onclick = () => ($("#chat").hidden = true);
  Object.keys(A).forEach((k) => {
    const x = document.createElement("button");
    x.innerHTML = ICONS[k] + "<span>" + k + "</span>";
    x.onclick = () => {
      say(k, 1);
      setTimeout(() => say(A[k]), 350);
    };
    $("#cq").append(x);
  });
}
// contact
const cf = $("#cf");
cf &&
  cf.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(cf);
    location.href = `mailto:${CFG.owner}?subject=Website message from ${encodeURIComponent(d.get("name"))}&body=${encodeURIComponent(d.get("message") + "\n\n" + d.get("email"))}`;
    $("#cfm").textContent =
      "Opening your email app to send the message.";
  });
// booking
const bf = $("#bf");
if (bf) {
  const fmt = (n) => "₦" + n.toLocaleString(),
    mk = (id, a, fn) =>
      a.forEach((x) => fn($("#" + id), x)),
    S = {
      loc: "",
      plan: null,
      time: "Evening",
      prog: new Set(),
      day: new Set(),
      ex: new Set(),
    };
  const LOCS = [
      [
        "Capital Branch",
        "Osogbo city centre, near Osun Capital Hotel",
      ],
      [
        "Testing Ground Branch",
        "Mercy Plaza, beside MRS Filling Station",
      ],
      [
        "Sasa Branch",
        "Beside Ade Kabelo Filling Station, Ibokun Road",
      ],
    ],
    EX = [
      ["Personal trainer", 20000, "month"],
      ["Nutrition guidance", 5000, "booking"],
      ["Body assessment", 0, "booking"],
      ["Progress tracking", 0, "booking"],
      ["Taekwondo uniform request", 0, "booking"],
      ["Kids supervision request", 0, "booking"],
    ];
  const opt = (box, a) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt";
    b.innerHTML = a.h;
    b.onclick = () => {
      box
        .querySelectorAll(".opt")
        .forEach((o) => o.classList.remove("sel"));
      b.classList.add("sel");
      a.f();
      upd();
    };
    box.append(b);
  };
  mk("o-loc", LOCS, (bx, a) =>
    opt(bx, {
      h: `<b>${a[0]}</b>${a[1]}`,
      f: () => (S.loc = a[0]),
    }),
  );
  mk("o-plan", CFG.plans, (bx, a) =>
    opt(bx, {
      h: `<b>${a.name}</b>${a.desc}<em>${fmt(a.price)}</em>`,
      f: () => {
        S.plan = a;
        lay();
      },
    }),
  );
  const chip = (id, a, set, one) =>
    mk(id, a, (bx, v) => {
      const l = document.createElement("label");
      l.className = "chip";
      l.innerHTML = `<input type="${one ? "radio" : "checkbox"}" name="${id}"><span>${v}</span>`;
      l.firstChild.onchange = (e) => {
        if (one) set.v = v;
        else e.target.checked ? set.add(v) : set.delete(v);
        upd();
      };
      bx.append(l);
    });
  chip("c-prog", CFG.progs, S.prog);
  chip(
    "c-time",
    ["Early morning", "Morning", "Afternoon", "Evening"],
    {},
    1,
  );
  $$("#c-time input")[3].checked = true;
  $$("#c-time input").forEach(
    (e, i) =>
      (e.onchange = () => {
        S.time = [
          "Early morning",
          "Morning",
          "Afternoon",
          "Evening",
        ][i];
        upd();
      }),
  );
  chip(
    "c-day",
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    S.day,
  );
  EX.forEach((x) => {
    const l = document.createElement("label");
    l.className = "chip";
    l.innerHTML = `<input type="checkbox"><span>${x[0]}<small>${x[1] ? fmt(x[1]) + " / " + x[2] : "Included on request"}</small></span>`;
    l.firstChild.onchange = (e) => {
      e.target.checked ? S.ex.add(x) : S.ex.delete(x);
      upd();
    };
    $("#c-ex").append(l);
  });
  for (let i = 1; i <= 14; i++)
    $("#ds").add(
      new Option(i + (i > 1 ? " days" : " day"), i),
    );
  $("#date").min = new Date().toISOString().slice(0, 10);
  const lay = () => {
    const m = S.plan && S.plan.id === "monthly";
    $("#lmo").style.display = m ? "grid" : "none";
    $("#lds").style.display = m ? "none" : "grid";
    upd();
  };
  const calc = () => {
    if (!S.plan) return { n: 0, lines: [], t: 0 };
    const m = S.plan.id === "monthly",
      k = m ? +$("#mo").value : +$("#ds").value,
      pp = +$("#pp").value,
      L = [
        [
          S.plan.name + " × " + k + (m ? " mo" : " d"),
          S.plan.price * k,
        ],
      ];
    S.ex.forEach((x) => {
      if (x[1])
        L.push([
          x[0],
          x[1] * (x[2] === "month" && m ? k : 1),
        ]);
    });
    const sub = L.reduce((a, b) => a + b[1], 0);
    if (pp > 1)
      L.push(["× " + pp + " people", sub * (pp - 1)]);
    return { lines: L, t: sub * pp, k, m, pp };
  };
  const upd = () => {
    const q = calc();
    $("#sm").innerHTML =
      (S.loc
        ? `<p><span>Branch</span><span>${S.loc}</span></p>`
        : "") +
      q.lines
        .map(
          (l) =>
            `<p><span>${l[0]}</span><span>${fmt(l[1])}</span></p>`,
        )
        .join("") +
      (S.prog.size
        ? `<p><span>Programmes</span><span>${[...S.prog].join(", ")}</span></p>`
        : "") +
      `<p><span>Time</span><span>${S.time}</span></p>`;
    $("#tt").textContent = fmt(q.t);
  };
  const stepsN = [
      "Branch",
      "Access",
      "Sessions",
      "Extras",
      "Details",
      "Review",
    ],
    fs = $$("#bf fieldset");
  let st = 0;
  const err = (m) => ($("#err").textContent = m || "");
  const show = () => {
    fs.forEach((f, i) =>
      f.classList.toggle("on", i === st),
    );
    $("#stp").innerHTML = stepsN
      .map(
        (n, i) =>
          `<li class="${i < st ? "dn" : i === st ? "on" : ""}"><i>${i < st ? "✓" : i + 1}</i><span>${n}</span></li>`,
      )
      .join("");
    $("#bk").style.visibility = st ? "visible" : "hidden";
    $("#nx").textContent =
      st === 5 ? "Submit request" : "Continue";
    if (st === 5) review();
    scrollTo({
      top: $(".bkp").offsetTop - 70,
      behavior: "smooth",
    });
  };
  const review = () => {
    const q = calc();
    $("#rv2").innerHTML =
      `<p><span>Name</span><span>${$("#nm").value}</span></p><p><span>Branch</span><span>${S.loc}</span></p><p><span>Plan</span><span>${S.plan.name}, ${q.m ? q.k + " month(s)" : q.k + " day(s)"}, ${q.pp} person(s)</span></p><p><span>Programmes</span><span>${[...S.prog].join(", ") || "Gym floor"}</span></p><p><span>Time and days</span><span>${S.time}; ${[...S.day].join(", ") || "Flexible"}</span></p><p><span>Start</span><span>${$("#date").value}</span></p><p><span>Goal</span><span>${$("#goal").value}, ${$("#lvl").value}</span></p><p class="t"><span>Estimated total</span><span>${fmt(q.t)}</span></p>`;
  };
  $("#bk").onclick = () => {
    err();
    st--;
    show();
  };
  ["mo", "ds", "pp"].forEach(
    (i) => ($("#" + i).onchange = upd),
  );
  $("#nx").onclick = async () => {
    err();
    if (st === 0 && !S.loc)
      return err("Choose a branch to continue.");
    if (st === 1 && !S.plan)
      return err("Choose daily or monthly access.");
    if (st === 2) {
      if (!S.prog.size)
        return err("Select at least one programme.");
      if (!$("#date").value)
        return err("Pick a start date.");
    }
    if (st === 4) {
      if (!$("#nm").value.trim())
        return err("Enter your full name.");
      if (!/^\S+@\S+\.\S+$/.test($("#em").value))
        return err("Enter a valid email address.");
      if ($("#ph").value.replace(/\D/g, "").length < 10)
        return err(
          "Enter a phone number with at least 10 digits.",
        );
      if (!$("#ag").checked)
        return err(
          "Tick the box to accept the terms and health waiver.",
        );
    }
    if (st < 5) {
      st++;
      return show();
    }
    const q = calc(),
      ref =
        "AT-" +
        Date.now().toString(36).toUpperCase().slice(-6),
      p = {
        ref,
        name: $("#nm").value,
        email: $("#em").value,
        phone: $("#ph").value,
        branch: S.loc,
        plan: S.plan.name,
        duration: q.m ? q.k + " month(s)" : q.k + " day(s)",
        people: q.pp,
        programmes: [...S.prog].join(", "),
        time: S.time,
        days: [...S.day].join(", ") || "Flexible",
        start: $("#date").value,
        extras:
          [...S.ex].map((x) => x[0]).join(", ") || "None",
        goal: $("#goal").value,
        level: $("#lvl").value,
        coach: $("#coach").value,
        health: $("#hn").value || "None",
        requests: $("#rq").value || "None",
        emergency: $("#en").value + " " + $("#ep").value,
        heard: $("#hw").value,
        total: fmt(q.t),
        owner_email: CFG.owner,
      },
      E = CFG.emailjs;
    $("#nx").disabled = true;
    try {
      if (E.key) {
        await emailjs.send(
          E.service,
          E.tplClient,
          p,
          E.key,
        );
        await emailjs.send(E.service, E.tplOwner, p, E.key);
      } else {
        location.href = `mailto:${CFG.owner}?subject=Booking request ${ref}: ${p.name}&body=${encodeURIComponent(
          Object.entries(p)
            .map(([k, v]) => k + ": " + v)
            .join("\n"),
        )}`;
      }
      bf.hidden = true;
      $("#stp").hidden = true;
      $("#done").hidden = false;
      $("#ref").textContent = ref;
      $(".bks").style.display = "none";
    } catch (x) {
      $("#nx").disabled = false;
      err(
        "We could not send your request. Call 07046595985 and we will book you in.",
      );
    }
  };
  show();
  lay();
}
const hd = $(".hd");
const sc = () =>
  hd.classList.toggle(
    "solid",
    scrollY > 40 ||
      !document.body.classList.contains("home"),
  );
sc();
addEventListener("scroll", sc, { passive: true });
$$("[data-price]").forEach((e) => {
  const p = CFG.plans.find((x) => x.id === e.dataset.price);
  e.textContent = p ? "₦" + p.price.toLocaleString() : "";
});
const pr = $("#pr");
if (
  pr &&
  matchMedia("(hover:hover)").matches &&
  !matchMedia("(prefers-reduced-motion:reduce)").matches
)
  addEventListener("pointermove", (e) => {
    const x = (e.clientX / innerWidth - 0.5) * 18,
      y = (e.clientY / innerHeight - 0.5) * 10;
    pr.style.transform = `translate(${x}px,${y}px)`;
  });
