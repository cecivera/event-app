import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { HelpRow } from "./HelpRow";

const meta = {
  title: "Help/HelpRow",
  component: HelpRow,
  parameters: { docs: { description: { component: "Entry of the help sheet." } } },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
  args: { label: "My QR won’t scan", onClick: fn() },
} satisfies Meta<typeof HelpRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
