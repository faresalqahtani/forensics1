// Simple quiz engine. Each question: {q, a:[options], c: index of correct, e: explanation}
(function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function build(box) {
    const bank = box.dataset.bank;
    const count = parseInt(box.dataset.count || "0", 10);
    let qs = [];
    if (bank === "all") {
      Object.keys(window.QS).forEach(k => (qs = qs.concat(window.QS[k])));
      qs = shuffle(qs);
    } else {
      qs = window.QS[bank].slice();
    }
    if (count) qs = qs.slice(0, count);

    box.innerHTML = "";
    let answered = 0, correct = 0;
    const bar = document.createElement("div");
    bar.className = "score";
    const label = document.createElement("span");
    const again = document.createElement("button");
    again.textContent = "Restart";
    again.onclick = () => build(box);
    bar.append(label, again);
    box.append(bar);
    const update = () => (label.textContent = `Score: ${correct} / ${answered}  (of ${qs.length})`);
    update();

    qs.forEach((item, n) => {
      const div = document.createElement("div");
      div.className = "q";
      const p = document.createElement("p");
      p.className = "qt";
      p.textContent = `${n + 1}. ${item.q}`;
      div.append(p);
      const opts = shuffle(item.a.map((t, i) => ({ t, ok: i === item.c })));
      const btns = opts.map(o => {
        const b = document.createElement("button");
        b.textContent = o.t;
        b.onclick = () => {
          btns.forEach((x, i) => {
            x.disabled = true;
            if (opts[i].ok) x.classList.add("right");
          });
          if (!o.ok) b.classList.add("wrong"); else correct++;
          answered++;
          div.classList.add("done");
          update();
          if (answered === qs.length) {
            res.style.display = "block";
            const pct = Math.round((correct / qs.length) * 100);
            res.textContent = `Final result: ${correct} / ${qs.length} (${pct}%)` + (pct >= 70 ? " — nice work!" : " — review the notes and try again.");
          }
        };
        div.append(b);
        return b;
      });
      const ex = document.createElement("div");
      ex.className = "ex";
      ex.textContent = item.e;
      div.append(ex);
      box.append(div);
    });
    const res = document.createElement("div");
    res.className = "card result";
    box.append(res);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-bank]").forEach(build);
  });
})();
