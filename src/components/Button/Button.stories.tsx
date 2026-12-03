import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type ButtonSize, type ButtonVariant } from './Button';

const AddIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>
);

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    // "Design" tab: the component in Figma (Material 3 Design Kit).
    design: { type: 'figma', url: 'https://www.figma.com/design/RpN8wnLTVCQHhArDJDKuQp/Material-3-Design-Kit--Community-?node-id=57994-2227' },
  },
  args: { children: 'Label', variant: 'filled', size: 'small', shape: 'round' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['filled', 'tonal', 'outlined', 'elevated', 'text'] },
    size: { control: 'inline-radio', options: ['xsmall', 'small', 'medium', 'large', 'xlarge'] },
    shape: { control: 'inline-radio', options: ['round', 'square'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try every property in the Controls panel. */
export const Playground: Story = {};

export const WithIcon: Story = { args: { icon: <AddIcon /> } };

const variants: ButtonVariant[] = ['filled', 'tonal', 'outlined', 'elevated', 'text'];
const sizes: ButtonSize[] = ['xsmall', 'small', 'medium', 'large', 'xlarge'];

/** All variants and sizes, mirroring the "Buttons" page in Figma. */
export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 24 }}>
      {variants.map((variant) => (
        <div key={variant} style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          {sizes.map((size) => (
            <Button key={size} {...args} variant={variant} size={size} icon={<AddIcon />} />
          ))}
          <Button {...args} variant={variant} icon={<AddIcon />} disabled />
        </div>
      ))}
    </div>
  ),
};

export const Square: Story = { ...AllVariants, args: { shape: 'square' } };
