import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Help/EmptyState",
  component: EmptyState,
  parameters: { docs: { description: { component: "Content that has not arrived yet." } } },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
  args: { title: "Live photos are coming", text: "The first photos arrive on 15 October from 18:00, Shanghai time." },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
