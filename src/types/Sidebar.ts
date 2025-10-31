export type MenuItemType = {
  label: string;
  children?: MenuItemType[];
};

export type SidebarType = {
  items: MenuItemType[];
  isOpen: boolean;
  onClose: () => void;
};