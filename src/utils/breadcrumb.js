/**
 * Auto-generates a breadcrumb array based on the current pathname
 * E.g., "/ai/email-writer" -> [{ name: "Ai", path: "/ai" }, { name: "Email Writer", path: "/ai/email-writer" }]
 */
export const generateBreadcrumbs = (pathname) => {
  if (!pathname || pathname === '/') return [];
  
  const pathSegments = pathname.split('/').filter(segment => segment.length > 0);
  
  const breadcrumbs = pathSegments.map((segment, index) => {
    const url = "/" + pathSegments.slice(0, index + 1).join('/');
    
    // Capitalize and replace dashes with spaces
    const name = segment
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
      
    return { name, path: url };
  });

  return breadcrumbs;
};
