document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.querySelector(".platforms-table");
  const source = wrap && wrap.querySelector("table");
  if (!source || typeof Tabulator === "undefined") return;

  const groups = {
    commercial: ["HCP Terraform", "ControlMonkey", "Spacelift", "env zero", "Scalr", "Harness IaCM", "Firefly"],
    open: ["Atlantis", "OTF", "Terrakube", "Terrapod", "Digger / OpenTaco", "Stategraph", "Terramate"],
  };

  const headers = [...source.querySelectorAll("thead th")];
  const fields = headers.map((_, i) => "c" + i);
  const names = headers.map((th) => th.textContent.replace(/\[\d+\]/g, "").trim());

  const data = [...source.querySelectorAll("tbody tr")].map((tr, r) => {
    const row = { id: r };
    [...tr.children].forEach((td, i) => { row[fields[i]] = td.innerHTML.trim(); });
    return row;
  });

  let pinnedColumn = null;
  const markColumn = (field, on) => {
    table.getColumn(field).getCells().forEach((cell) => cell.getElement().classList.toggle("col-hover", on));
    table.getColumn(field).getElement().classList.toggle("col-hover", on);
  };

  const columns = headers.map((th, i) => i === 0
    ? {
        title: "Feature", field: fields[0], frozen: true, formatter: "html", headerSort: false,
        width: window.innerWidth < 600 ? 140 : 230,
        headerFilter: "input", headerFilterPlaceholder: "Filter features",
        headerFilterFunc: (term, value) => value.replace(/<[^>]+>/g, "").toLowerCase().includes(term.toLowerCase()),
      }
    : {
        title: th.innerHTML.trim(), field: fields[i], formatter: "html", hozAlign: "center",
        headerHozAlign: "center", headerSort: false, minWidth: window.innerWidth < 600 ? 100 : 120,
        cellMouseEnter: (e, cell) => markColumn(cell.getField(), true),
        cellMouseLeave: (e, cell) => { if (cell.getField() !== pinnedColumn) markColumn(cell.getField(), false); },
        headerClick: (e, column) => {
          if (pinnedColumn) markColumn(pinnedColumn, false);
          pinnedColumn = pinnedColumn === column.getField() ? null : column.getField();
          if (pinnedColumn) markColumn(pinnedColumn, true);
        },
      });

  const host = document.createElement("div");
  host.className = "platforms-grid";
  source.replaceWith(host);

  const table = new Tabulator(host, {
    data, columns, layout: "fitDataTable", maxHeight: "80vh",
    selectableRows: true, rowHeader: false,
  });

  const bar = document.createElement("div");
  bar.className = "platforms-controls";
  bar.innerHTML =
    '<span>Show:</span>' +
    '<button type="button" data-group="all" aria-pressed="true">All</button>' +
    '<button type="button" data-group="commercial" aria-pressed="false">Commercial</button>' +
    '<button type="button" data-group="open" aria-pressed="false">Open source</button>' +
    '<button type="button" data-clear>Clear highlights</button>';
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
    const group = btn.dataset.group;
    bar.querySelectorAll("[data-group]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    names.forEach((name, i) => {
      if (i === 0) return;
      const show = group === "all" || groups[group].includes(name);
      show ? table.showColumn(fields[i]) : table.hideColumn(fields[i]);
    });
  });
});
