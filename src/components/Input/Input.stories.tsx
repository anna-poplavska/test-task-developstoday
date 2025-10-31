import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Text: Story = { args: { placeholder: "Type text..." } };
export const Password: Story = { args: { type: "password", placeholder: "Password" } };
export const Number: Story = { args: { type: "number", placeholder: "Enter number" } };
export const Clearable: Story = { args: { clearable: true, placeholder: "Clear me" } };
export const PasswordClearable: Story = { args: { type: "password", clearable: true } };