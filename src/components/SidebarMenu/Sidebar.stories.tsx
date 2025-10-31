import { useState } from "react";
import { Sidebar } from "./Sidebar";
import type { Meta, StoryObj } from "@storybook/react";
import type { SidebarType } from "../../types/Sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "Navigation/SimpleSidebar",
  component: Sidebar,
};
export default meta;

type Story = StoryObj<typeof Sidebar>;

const Template = (args: SidebarType) => {
  const [open, setOpen] = useState(args.isOpen);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open Sidebar</button>
      <Sidebar {...args} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

const oneLevelItems = [
  { label: "Home" },
  { label: "About" },
  { label: "Contact" },
];

const twoLevelItems = [
  { label: "Dashboard" },
  {
    label: "Settings",
    children: [
      { label: "Profile" },
      { label: "Security" },
    ],
  },
];

export const OneLevel: Story = {
  render: Template,
  args: {
    items: oneLevelItems,
    isOpen: false,
  },
};

export const TwoLevels: Story = {
  render: Template,
  args: {
    items: twoLevelItems,
    isOpen: false,
  },
};