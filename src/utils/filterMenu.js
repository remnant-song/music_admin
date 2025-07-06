// utils/filterMenu.js

export function filterMenuByRole(navData, role) {
  const filtered = [];

  navData.forEach(item => {
    // 判断是否显示该模块
    const showAll = item.show === "all" || !item.show;
    const matchRole = item.show === role;
    
    // 如果子路由有权限，也允许显示父路由
    if (item.children && item.children.length) {
      const children = item.children.filter(
        c => c.show === "all" || c.show === role
      );

      if ((showAll || matchRole || children.length > 0)) {
        filtered.push({
          ...item,
          children,
        });
      }
    } else if (showAll || matchRole) {
      filtered.push({ ...item });
    }
  });

  return filtered;
}
