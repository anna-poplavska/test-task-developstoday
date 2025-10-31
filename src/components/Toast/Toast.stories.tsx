import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
};
export default meta;

type Story = StoryObj<typeof Toast>;

export const Info: Story = { args: { message: "Information message", type: "info" } };
export const Success: Story = { args: { message: "Saved successfully!", type: "success" } };
export const Error: Story = { args: { message: "Something went wrong!", type: "error", duration: 5000 } };