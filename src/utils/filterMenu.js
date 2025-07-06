// utils/filterMenu.js
export function filterMenuByRole(menu, role) {
  return menu
    .map((item) => {
      const children = item.children ? filterMenuByRole(item.children, role) : [];

      const show = item.show || "all";
      const visible =
        show === "all" ||
        (show === "admin" && role === 0) ||
        (show === "singer" && role === 1);

      if (visible || children.length) {
        return { ...item, children };
      }

      return null;
    })
    .filter(Boolean);
}
