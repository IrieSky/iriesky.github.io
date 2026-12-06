(() => {
  "use strict";

  // Practice readiness target (not CompTIA's scaled 675/700 on 100–900).
  const PASS_MARK = 80;
  // Official V15 sitting: max 90 questions / 90 minutes ≈ 60s each.
  const SECONDS_PER_QUESTION = 60;

  const state = {
    core: "both",
    length: 25,
    mode: "exam",
    timed: true,
    queue: [],
    index: 0,
    answers: {}, // id -> choice index
    flagged: new Set(),
    secondsLeft: 0,
    timerId: null,
    finished: false,
    reviewFilter: "all",
  };

  const els = {
    landing: document.getElementById("screen-landing"),
    exam: document.getElementById("screen-exam"),
    results: document.getElementById("screen-results"),
    bankCount: document.getElementById("bank-count"),
    lengthSelect: document.getElementById("length-select"),
    modeSelect: document.getElementById("mode-select"),
    timerToggle: document.getElementById("timer-toggle"),
    setupPanel: document.getElementById("setup-panel"),
    qText: document.getElementById("q-text"),
    qCore: document.getElementById("q-core"),
    qDomain: document.getElementById("q-domain"),
    qNumber: document.getElementById("q-number"),
    choices: document.getElementById("choices"),
    feedback: document.getElementById("feedback"),
    feedbackVerdict: document.getElementById("feedback-verdict"),
    feedbackBody: document.getElementById("feedback-body"),
    qGrid: document.getElementById("q-grid"),
    progressFill: document.getElementById("progress-fill"),
    statProgress: document.getElementById("stat-progress"),
    statTimer: document.getElementById("stat-timer"),
    statAnswered: document.getElementById("stat-answered"),
    btnFlag: document.getElementById("btn-flag"),
    scoreRing: document.getElementById("score-ring"),
    scorePct: document.getElementById("score-pct"),
    scoreFrac: document.getElementById("score-frac"),
    scoreTitle: document.getElementById("score-title"),
    scoreSummary: document.getElementById("score-summary"),
    domainTable: document.querySelector("#domain-table tbody"),
    reviewList: document.getElementById("review-list"),
  };

  function bank() {
    return Array.isArray(window.AP_QUESTIONS) ? window.AP_QUESTIONS : [];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Clone a question and shuffle choices, remapping the correct index. */
  function withShuffledChoices(q) {
    const indexed = q.choices.map((text, i) => ({ text, i }));
    const mixed = shuffle(indexed);
    return {
      ...q,
      choices: mixed.map((c) => c.text),
      answer: mixed.findIndex((c) => c.i === q.answer),
    };
  }

  function showScreen(name) {
    const map = {
      landing: els.landing,
      exam: els.exam,
      results: els.results,
    };
    Object.entries(map).forEach(([key, el]) => {
      const on = key === name;
      el.classList.toggle("active", on);
      if (on) el.removeAttribute("hidden");
      else el.setAttribute("hidden", "");
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateBankNote() {
    const all = bank();
    const c1 = all.filter((q) => q.core === 1).length;
    const c2 = all.filter((q) => q.core === 2).length;
    els.bankCount.textContent = `${all.length} original practice questions · Core 1: ${c1} · Core 2: ${c2}`;
  }

  function filteredPool() {
    const all = bank();
    if (state.core === "1") return all.filter((q) => q.core === 1);
    if (state.core === "2") return all.filter((q) => q.core === 2);
    return all.slice();
  }

  function buildQueue() {
    let pool = shuffle(filteredPool()).map(withShuffledChoices);
    if (!pool.length) return [];
    if (state.length === "all") return pool;
    const n = Math.min(Number(state.length), pool.length);
    return pool.slice(0, n);
  }

  function answeredCount() {
    return Object.keys(state.answers).length;
  }

  function formatTime(totalSeconds) {
    const s = Math.max(0, totalSeconds | 0);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function tickTimer() {
    state.secondsLeft -= 1;
    els.statTimer.textContent = formatTime(state.secondsLeft);
    els.statTimer.classList.toggle("warn", state.secondsLeft <= 300 && state.secondsLeft > 60);
    els.statTimer.classList.toggle("danger", state.secondsLeft <= 60);
    if (state.secondsLeft <= 0) {
      stopTimer();
      finishExam(true);
    }
  }

  function startTimer() {
    stopTimer();
    if (!state.timed) {
      els.statTimer.hidden = true;
      return;
    }
    state.secondsLeft = Math.max(60, state.queue.length * SECONDS_PER_QUESTION);
    els.statTimer.hidden = false;
    els.statTimer.textContent = formatTime(state.secondsLeft);
    els.statTimer.classList.remove("warn", "danger");
    state.timerId = setInterval(tickTimer, 1000);
  }

  function currentQuestion() {
    return state.queue[state.index];
  }

  function renderNavigator() {
    els.qGrid.innerHTML = "";
    state.queue.forEach((q, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-dot";
      btn.textContent = String(i + 1);
      btn.setAttribute("aria-label", `Go to question ${i + 1}`);
      if (i === state.index) btn.classList.add("current");
      if (state.answers[q.id] !== undefined) btn.classList.add("answered");
      if (state.flagged.has(q.id)) btn.classList.add("flagged");
      btn.addEventListener("click", () => {
        state.index = i;
        renderQuestion();
      });
      els.qGrid.appendChild(btn);
    });
  }

  function renderChoices(q, reveal) {
    const letters = ["A", "B", "C", "D"];
    const selected = state.answers[q.id];
    els.choices.innerHTML = "";
    q.choices.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", selected === i ? "true" : "false");
      if (selected === i) btn.classList.add("selected");
      if (reveal) {
        if (i === q.answer) btn.classList.add("reveal-correct");
        else if (selected === i && selected !== q.answer) btn.classList.add("reveal-wrong");
      }
      btn.innerHTML = `<span class="letter">${letters[i]}</span><span class="label"></span>`;
      btn.querySelector(".label").textContent = text;
      btn.addEventListener("click", () => selectAnswer(i));
      els.choices.appendChild(btn);
    });
  }

  function showStudyFeedback(q) {
    const selected = state.answers[q.id];
    if (selected === undefined || state.mode !== "study") {
      els.feedback.classList.remove("visible");
      return;
    }
    const ok = selected === q.answer;
    els.feedbackVerdict.textContent = ok ? "Correct" : "Incorrect";
    els.feedbackVerdict.className = `verdict ${ok ? "ok" : "bad"}`;
    els.feedbackBody.textContent = q.explanation;
    els.feedback.classList.add("visible");
  }

  function renderQuestion() {
    const q = currentQuestion();
    if (!q) return;

    const total = state.queue.length;
    const num = state.index + 1;
    els.qText.textContent = q.question;
    els.qCore.textContent = `Core ${q.core}`;
    els.qDomain.textContent = q.domain;
    els.qNumber.textContent = `Question ${num}`;
    els.statProgress.textContent = `Q ${num} / ${total}`;
    els.statAnswered.textContent = `${answeredCount()} answered`;
    els.progressFill.style.width = `${(answeredCount() / total) * 100}%`;

    const flagged = state.flagged.has(q.id);
    els.btnFlag.textContent = flagged ? "Unflag" : "Flag for review";
    els.btnFlag.setAttribute("aria-pressed", flagged ? "true" : "false");

    const reveal = state.mode === "study" && state.answers[q.id] !== undefined;
    renderChoices(q, reveal);
    showStudyFeedback(q);
    renderNavigator();

    document.getElementById("btn-prev").disabled = state.index === 0;
    const nextBtn = document.getElementById("btn-next");
    nextBtn.textContent = state.index === total - 1 ? "Review & submit" : "Next";
  }

  function selectAnswer(choiceIndex) {
    if (state.finished) return;
    const q = currentQuestion();
    state.answers[q.id] = choiceIndex;
    const reveal = state.mode === "study";
    renderChoices(q, reveal);
    showStudyFeedback(q);
    els.statAnswered.textContent = `${answeredCount()} answered`;
    els.progressFill.style.width = `${(answeredCount() / state.queue.length) * 100}%`;
    renderNavigator();
  }

  function launchExam() {
    state.length = els.lengthSelect.value === "all" ? "all" : Number(els.lengthSelect.value);
    state.mode = els.modeSelect.value;
    state.timed = els.timerToggle.getAttribute("aria-checked") === "true";
    state.queue = buildQueue();
    state.index = 0;
    state.answers = {};
    state.flagged = new Set();
    state.finished = false;
    state.reviewFilter = "all";

    if (!state.queue.length) {
      els.bankCount.textContent = "No questions available for that filter.";
      return;
    }

    showScreen("exam");
    startTimer();
    renderQuestion();
  }

  function grade() {
    let correct = 0;
    const byDomain = {};
    state.queue.forEach((q) => {
      const ok = state.answers[q.id] === q.answer;
      if (ok) correct += 1;
      if (!byDomain[q.domain]) byDomain[q.domain] = { correct: 0, total: 0 };
      byDomain[q.domain].total += 1;
      if (ok) byDomain[q.domain].correct += 1;
    });
    const total = state.queue.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    return { correct, total, pct, byDomain };
  }

  function finishExam(fromTimer) {
    if (state.finished) return;
    state.finished = true;
    stopTimer();

    const unanswered = state.queue.length - answeredCount();
    if (!fromTimer && unanswered > 0) {
      const ok = window.confirm(
        `You have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Submit anyway?`
      );
      if (!ok) {
        state.finished = false;
        if (state.timed && state.secondsLeft > 0) {
          state.timerId = setInterval(tickTimer, 1000);
        }
        return;
      }
    }

    const result = grade();
    els.scoreRing.style.setProperty("--p", String(result.pct));
    els.scorePct.textContent = `${result.pct}%`;
    els.scoreFrac.textContent = `${result.correct} / ${result.total}`;

    const passed = result.pct >= PASS_MARK;
    els.scoreTitle.textContent = fromTimer
      ? "Time’s up"
      : passed
        ? "Strong pass range"
        : "Keep drilling";
    els.scoreSummary.textContent = fromTimer
      ? `Time ended at ${result.correct}/${result.total} (${result.pct}%). Practice target ${PASS_MARK}%+. Real A+ uses scaled scores (1201: 675, 1202: 700).`
      : `You scored ${result.correct} of ${result.total} (${result.pct}%). Practice target ${PASS_MARK}%+. Real A+ uses scaled scores (Core 1: 675, Core 2: 700 on 100–900)—not raw percent.`;

    els.domainTable.innerHTML = "";
    Object.entries(result.byDomain)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .forEach(([domain, stats]) => {
        const pct = Math.round((stats.correct / stats.total) * 100);
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${escapeHtml(domain)}</td>
          <td>${stats.correct}/${stats.total} (${pct}%)</td>
          <td><div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div></td>
        `;
        els.domainTable.appendChild(tr);
      });

    document.querySelectorAll("#review-filters button").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.filter === "all" ? "true" : "false");
    });
    state.reviewFilter = "all";
    renderReview();
    showScreen("results");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderReview() {
    const letters = ["A", "B", "C", "D"];
    els.reviewList.innerHTML = "";
    const items = state.queue
      .map((q, i) => ({ q, i }))
      .filter(({ q }) => {
        const selected = state.answers[q.id];
        const missed = selected === undefined || selected !== q.answer;
        const flagged = state.flagged.has(q.id);
        if (state.reviewFilter === "missed") return missed;
        if (state.reviewFilter === "flagged") return flagged;
        return true;
      });

    if (!items.length) {
      const empty = document.createElement("p");
      empty.style.color = "var(--muted)";
      empty.textContent = "Nothing in this filter.";
      els.reviewList.appendChild(empty);
      return;
    }

    items.forEach(({ q, i }) => {
      const selected = state.answers[q.id];
      const ok = selected === q.answer;
      const div = document.createElement("article");
      div.className = `review-item ${ok ? "correct" : "missed"}`;
      const your =
        selected === undefined
          ? "No answer"
          : `${letters[selected]}. ${q.choices[selected]}`;
      const correct = `${letters[q.answer]}. ${q.choices[q.answer]}`;
      div.innerHTML = `
        <div class="meta">
          <span class="chip core">Core ${q.core}</span>
          <span class="chip">${escapeHtml(q.domain)}</span>
          <span class="chip">Q${i + 1}</span>
          <span class="chip">${ok ? "Correct" : "Missed"}</span>
          ${state.flagged.has(q.id) ? '<span class="chip">Flagged</span>' : ""}
        </div>
        <h3></h3>
        <p class="you"><strong>Your answer:</strong> <span class="ya"></span></p>
        <p><strong>Correct:</strong> <span class="ca"></span></p>
        <p class="ex"></p>
      `;
      div.querySelector("h3").textContent = q.question;
      div.querySelector(".ya").textContent = your;
      div.querySelector(".ca").textContent = correct;
      div.querySelector(".ex").textContent = q.explanation;
      els.reviewList.appendChild(div);
    });
  }

  function wireSetup() {
    document.querySelectorAll(".segmented [data-core]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".segmented [data-core]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        state.core = btn.dataset.core;
      });
    });

    els.timerToggle.addEventListener("click", () => {
      const next = els.timerToggle.getAttribute("aria-checked") !== "true";
      els.timerToggle.setAttribute("aria-checked", next ? "true" : "false");
    });

    document.getElementById("btn-start").addEventListener("click", launchExam);
    document.getElementById("btn-launch").addEventListener("click", launchExam);
    document.getElementById("btn-scroll-setup").addEventListener("click", () => {
      els.setupPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  function wireExam() {
    document.getElementById("btn-prev").addEventListener("click", () => {
      if (state.index > 0) {
        state.index -= 1;
        renderQuestion();
      }
    });

    document.getElementById("btn-next").addEventListener("click", () => {
      if (state.index < state.queue.length - 1) {
        state.index += 1;
        renderQuestion();
      } else {
        finishExam(false);
      }
    });

    els.btnFlag.addEventListener("click", () => {
      const q = currentQuestion();
      if (state.flagged.has(q.id)) state.flagged.delete(q.id);
      else state.flagged.add(q.id);
      renderQuestion();
    });

    document.getElementById("btn-submit").addEventListener("click", () => finishExam(false));
    document.getElementById("btn-quit").addEventListener("click", () => {
      const ok = window.confirm("Quit this exam? Progress will be lost.");
      if (!ok) return;
      stopTimer();
      state.finished = true;
      showScreen("landing");
    });
  }

  function wireResults() {
    document.getElementById("btn-retry").addEventListener("click", launchExam);
    document.getElementById("btn-home").addEventListener("click", () => {
      stopTimer();
      showScreen("landing");
    });

    document.querySelectorAll("#review-filters button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#review-filters button").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        state.reviewFilter = btn.dataset.filter;
        renderReview();
      });
    });
  }

  function init() {
    updateBankNote();
    wireSetup();
    wireExam();
    wireResults();

    document.addEventListener("keydown", (e) => {
      if (!els.exam.classList.contains("active") || state.finished) return;
      if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
      const key = e.key.toLowerCase();
      if (["a", "b", "c", "d", "1", "2", "3", "4"].includes(key)) {
        const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
        selectAnswer(map[key]);
      } else if (key === "arrowright" || key === "n") {
        document.getElementById("btn-next").click();
      } else if (key === "arrowleft" || key === "p") {
        document.getElementById("btn-prev").click();
      } else if (key === "f") {
        els.btnFlag.click();
      }
    });
  }

  init();
})();
