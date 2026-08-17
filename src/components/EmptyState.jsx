import { Icon } from './Icon.jsx';
export function EmptyState({ title, description, action }) { return <div className="empty-state"><span><Icon name="bag" size={28}/></span><h2>{title}</h2><p>{description}</p>{action}</div>; }
