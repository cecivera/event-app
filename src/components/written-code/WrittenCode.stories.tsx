import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WrittenCode } from "./WrittenCode";

const meta = {
  title: "Help/WrittenCode",
  component: WrittenCode,
  parameters: { docs: { description: { component: "Fallback when the QR cannot be scanned." } } },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
  args: { code: "SS-1002" },
} satisfies Meta<typeof WrittenCode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
