import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { OnboardingTopBar } from "./OnboardingTopBar";

const meta = {
  title: "Onboarding/OnboardingTopBar",
  component: OnboardingTopBar,
  parameters: { docs: { description: { component: "Progress and Skip for each onboarding step." } } },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
  args: { step: "1 of 3", onSkip: fn() },
} satisfies Meta<typeof OnboardingTopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Skip" }));
    await expect(args.onSkip).toHaveBeenCalledTimes(1);
  },
};
