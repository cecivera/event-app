import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatureBullet } from "./FeatureBullet";

const meta = {
  title: "Onboarding/FeatureBullet",
  component: FeatureBullet,
  parameters: { docs: { description: { component: "One thing the guest can do at the event." } } },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
  args: { children: "Show your pass at the door" },
} satisfies Meta<typeof FeatureBullet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ByGuestType: Story = {
  render: () => (
    <ul style={{ margin: 0, padding: 0 }}>
      <FeatureBullet>Follow the programme live</FeatureBullet>
      <FeatureBullet>See the photos as they arrive</FeatureBullet>
      <FeatureBullet>Download the press release</FeatureBullet>
    </ul>
  ),
};
