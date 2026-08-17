export function Link({ to, navigate, className = '', children, ...props }) {
  return <a href={to} className={className} onClick={(event) => { event.preventDefault(); navigate(to); }} {...props}>{children}</a>;
}
