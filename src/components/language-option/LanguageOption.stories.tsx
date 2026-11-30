import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { LanguageOption } from "./LanguageOption";

const meta = {
  title: "Onboarding/LanguageOption",
  component: LanguageOption,
  parameters: { docs: { description: { component: "A single language choice, selected or not." } } },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
  args: { label: "English", lang: "en", selected: false, onSelect: fn() },
} satisfies Meta<typeof LanguageOption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("radio"));
    await expect(args.onSelect).toHaveBeenCalledTimes(1);
  },
};

export const Picker: Story = {
  render: () => (
    <div role="radiogroup" aria-label="Choose your language" style={{ display: "grid", gap: 8 }}>
      <LanguageOption label="English" lang="en" selected />
      <LanguageOption label="简体中文" lang="zh-Hans" />
    </div>
  ),
};
