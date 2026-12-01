import type { ReactNode } from 'react';
import './status.css';

interface StatusScreenProps {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}

const StatusScreen = ({ title, children, action }: StatusScreenProps) => (
  <main className="status">
    <h1 className="status__title">{title}</h1>
    {children && <div className="status__text">{children}</div>}
    {action}
  </main>
);

export default StatusScreen;
