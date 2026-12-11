document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.querySelector(".platforms-table");
  const source = wrap && wrap.querySelector("table");
  if (!source || typeof Tabulator === "undefined") return;

  const groups = {
    commercial: ["HCP Terraform", "ControlMonkey", "Spacelift", "env zero", "Scalr", "Harness IaCM", "Firefly"],
    open: ["Atlantis", "OTF", "Terrakube", "Terrapod", "Digger / OpenTaco", "Stategraph", "Terramate"],
  };
  const symbols = ["✅", "🟡", "❌", "➖"];
  const narrow = window.innerWidth < 600;
  const short = {
    "Proprietary": "Closed", "Apache-2.0": "Apache", "MPL-2.0": "MPL",
    "MIT and proprietary ee/": "MIT + paid", "MPL-2.0 and commercial": "MPL + paid", "MPL-2.0 CLI, paid Cloud": "MPL + paid",
    "Resources under management": "Per resource", "Nothing": "Free", "From $800/month": "$800+/mo",
    "Workers, from $399/month": "$399+/mo", "Successful runs, from $1,000/month": "$1k+/mo", "Runs, $0.99 each": "$0.99/run",
    "Active workspaces": "Per workspace", "Cloud assets": "Per asset", "Nothing, or the enterprise edition": "Free + paid",
    "Nothing, or Pro": "Free + paid", "Nothing, or Terramate Cloud": "Free + paid",
  };

  const headers = [...source.querySelectorAll("thead th")];
  const fields = headers.map((_, i) => "c" + i);
  const names = headers.map((th) => th.textContent.replace(/\[\d+\]/g, "").trim());
  const plain = (html) => html.replace(/<[^>]+>/g, "").trim();

  const data = [...source.querySelectorAll("tbody tr")].map((tr, r) => {
    const row = { id: r };
    [...tr.children].forEach((td, i) => { row[fields[i]] = td.innerHTML.trim(); });
    return row;
  });

  const splitCell = (html) => {
    const symbol = symbols.find((s) => html.startsWith(s));
    if (!symbol) return { symbol: null, note: plain(html) };
    return { symbol, note: plain(html.slice(symbol.length)) };
  };

  let detailed = false;
  let group = "all";
  let pinnedColumn = null;
  let table = null;

  const markColumn = (field, on) => {
    const column = table.getColumn(field);
    column.getCells().forEach((cell) => cell.getElement().classList.toggle("col-hover", on));
    column.getElement().classList.toggle("col-hover", on);
  };

  const cellFormatter = (cell) => {
    const html = cell.getValue() || "";
    if (detailed) return html;
    const { symbol, note } = splitCell(html);
    if (!symbol) {
      const text = plain(html);
      return '<span class="platforms-text">' + (short[text] || text) + (short[text] ? '<sup class="platforms-note">*</sup>' : "") + "</span>";
    }
    return note ? symbol + '<sup class="platforms-note">*</sup>' : symbol;
  };

  const cellTooltip = (e, cell) => {
    if (detailed) return false;
    const { symbol, note } = splitCell(cell.getValue() || "");
    if (!symbol) return short[note] ? note : false;
    return note ? note : false;
  };

  const columnsFor = () => headers.map((th, i) => i === 0
    ? {
        title: "Feature", field: fields[0], frozen: true, formatter: "html", headerSort: false,
        width: narrow ? 120 : (detailed ? 230 : 180),
        headerFilter: "input", headerFilterPlaceholder: "Filter features",
        headerFilterFunc: (term, value) => plain(value).toLowerCase().includes(term.toLowerCase()),
      }
    : {
        title: detailed ? th.innerHTML.trim() : th.innerHTML.trim().replace(/<sup>(\[\d+\])<\/sup>/, ' <span class="platforms-ref">$1</span>'),
        field: fields[i], formatter: cellFormatter, tooltip: cellTooltip,
        hozAlign: "center", headerHozAlign: "center", headerSort: false,
        headerVertical: !detailed, headerWordWrap: detailed,
        minWidth: detailed ? 120 : 52,
        visible: group === "all" || groups[group].includes(names[i]),
        headerMouseEnter: (e, column) => {
          showLabel(names[i], column.getElement());
          markColumn(column.getField(), true);
        },
        headerMouseLeave: (e, column) => {
          label.hidden = true;
          if (column.getField() !== pinnedColumn) markColumn(column.getField(), false);
        },
        cellMouseEnter: (e, cell) => markColumn(cell.getField(), true),
        cellMouseLeave: (e, cell) => { if (cell.getField() !== pinnedColumn) markColumn(cell.getField(), false); },
        headerClick: (e, column) => {
          if (e.target.closest("a")) return;
          if (pinnedColumn) markColumn(pinnedColumn, false);
          pinnedColumn = pinnedColumn === column.getField() ? null : column.getField();
          if (pinnedColumn) markColumn(pinnedColumn, true);
        },
      });

  const label = document.createElement("div");
  label.className = "platforms-label";
  label.hidden = true;
  document.body.appendChild(label);
  const showLabel = (text, el) => {
    const r = el.getBoundingClientRect();
    label.textContent = text;
    label.hidden = false;
    label.style.left = r.left + r.width / 2 + window.scrollX + "px";
    label.style.top = r.bottom + window.scrollY + 6 + "px";
  };

  const host = document.createElement("div");
  host.className = "platforms-grid";
  source.replaceWith(host);

  const build = () => {
    const selected = table ? table.getSelectedData().map((d) => d.id) : [];
    if (table) table.destroy();
    pinnedColumn = null;
    host.classList.toggle("platforms-compact", !detailed);
    table = new Tabulator(host, {
      data, columns: columnsFor(), maxHeight: "80vh",
      layout: detailed ? "fitDataTable" : "fitColumns",
      selectableRows: true,
    });
    table.on("tableBuilt", () => { if (selected.length) table.selectRow(selected); });
  };

  const bar = document.createElement("div");
  bar.className = "platforms-controls";
  bar.innerHTML =
    '<span>Show:</span>' +
    '<button type="button" data-group="all" aria-pressed="true">All</button>' +
    '<button type="button" data-group="commercial" aria-pressed="false">Commercial</button>' +
    '<button type="button" data-group="open" aria-pressed="false">Open source</button>' +
    '<button type="button" data-detail aria-pressed="false">Show details</button>' +
    '<button type="button" data-clear>Clear highlights</button>' +
    '<span class="platforms-hint">* hover for details</span>';
  host.before(bar);

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.hasAttribute("data-clear")) {
      table.deselectRow();
      if (pinnedColumn) markColumn(pinnedColumn, false);
      pinnedColumn = null;
      return;
    }
    if (btn.hasAttribute("data-detail")) {
      detailed = !detailed;
      btn.setAttribute("aria-pressed", String(detailed));
      btn.textContent = detailed ? "Hide details" : "Show details";
      bar.querySelector(".platforms-hint").hidden = detailed;
      build();
      return;
    }
    group = btn.dataset.group;
    bar.querySelectorAll("[data-group]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    names.forEach((name, i) => {
      if (i === 0) return;
      const show = group === "all" || groups[group].includes(name);
      show ? table.showColumn(fields[i]) : table.hideColumn(fields[i]);
    });
    table.redraw(true);
  });

  build();
});
