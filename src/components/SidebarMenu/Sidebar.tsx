import { useState } from 'react';
import type { MenuItemType, SidebarType } from '../../types/Sidebar';

export const Sidebar = ({ items, isOpen, onClose }: SidebarType) => {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (label: string) => {
    setOpenItems((prev) =>
      prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label]
    );
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.3)',
          }}
        />
      )}

      <aside
        style={{
          position: 'fixed',
          top: 0,
          right: isOpen ? 0 : '-250px',
          width: '250px',
          height: '100vh',
          boxSizing: 'border-box',
          background: 'white',
          borderLeft: '1px solid #ddd',
          padding: '10px',
          transition: 'right 0.3s',
          overflowY: 'auto',
        }}
      >
        <h3>Menu</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map((item) => (
            <SidebarItem
              key={item.label}
              item={item}
              openItems={openItems}
              onToggle={toggleItem}
            />
          ))}
        </ul>
      </aside>
    </>
  );
};

type SidebarItemProps = {
  item: MenuItemType;
  openItems: string[];
  onToggle: (label: string) => void;
};

const SidebarItem = ({ item, openItems, onToggle }: SidebarItemProps) => {
  const isOpen = openItems.includes(item.label);
  const hasChildren = !!item.children?.length;

  return (
    <li style={{ marginBottom: '6px' }}>
      <div
        style={{
          cursor: hasChildren ? 'pointer' : 'default',
          padding: '6px',
          background: '#f3f3f3',
          borderRadius: '4px',
        }}
        onClick={() => hasChildren && onToggle(item.label)}
      >
        {item.label} {hasChildren && (isOpen ? '▲' : '▼')}
      </div>

      {hasChildren && isOpen && (
        <ul style={{ marginLeft: '15px', marginTop: '5px', padding: 0 }}>
          {item.children!.map((child) => (
            <li
              key={child.label}
              style={{
                background: '#fafafa',
                borderRadius: '4px',
                padding: '5px',
                marginBottom: '3px',
              }}
            >
              {child.label}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
