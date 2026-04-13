function FilterAutomationsgooglesheet(list) {
  if(!Array.isArray(list)) return [];
  var out = [];
  for (var i = 0; i < list.length; i++) {
    var a = list[i];
    var ds = (a && (a.dataSourceName || (a.dataSource && a.dataSource.name))) || "";
    if (String(ds) === "Google Sheets") out.push(a);
  }
  return out;
}