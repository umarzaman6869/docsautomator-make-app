function FilterAutomationsAirtable(list) {
  if (!Array.isArray(list)) return [];
  return list.filter(a => {
    const ds = a?.dataSourceName ?? a?.dataSource?.name ?? "";
    return String(ds) === "Airtable";
  });
}
