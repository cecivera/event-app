import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { InvalidResult } from "./InvalidResult";

const meta = {
  title: "Check-in/InvalidResult",
  component: InvalidResult,
  parameters: { docs: { description: { component: "Why a pass was rejected and what to do next." } } },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
  args: { reason: "Code not found", code: "SS-9999", detail: "No guest has this code.", actionLabel: "Check the code again", followUp: "Type it again as it appears on the pass.", onAction: fn() },
} satisfies Meta<typeof InvalidResult>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button"));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText("Type it again as it appears on the pass.")).toBeInTheDocument();
  },
};

export const AlreadyCheckedIn: Story = {
  args: { reason: "Already checked in", code: "SS-1001", detail: "This pass was used at 18:12.", actionLabel: "Ask for ID", followUp: "Compare the name on the ID with the pass." },
};

export const OtherEvent: Story = {
  args: { reason: "Not valid for this event", code: "SS-2001", detail: "This pass belongs to another event.", actionLabel: "Call supervisor", followUp: "Ask the guest to wait." },
};
