import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField, type TextFieldProps, type TextFieldVariant } from './TextField';
import { Icon } from '../Icon/Icon';
import searchIcon from '../../assets/icons/search.svg';
import cancelIcon from '../../assets/icons/cancel.svg';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  parameters: {
    // "Design" tab: the component in Figma (Material 3 Design Kit).
    design: { type: 'figma', url: 'https://www.figma.com/design/RpN8wnLTVCQHhArDJDKuQp/Material-3-Design-Kit--Community-?node-id=52798-24373' },
  },
  args: {
    variant: 'filled',
    label: 'Label',
    supportingText: 'Supporting text',
    placeholder: 'Placeholder',
    error: false,
    disabled: false,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['filled', 'outlined'] },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try every property in the Controls panel. */
export const Playground: Story = {};

export const WithIcons: Story = {
  args: { leadingIcon: <Icon src={searchIcon} />, trailingIcon: <Icon src={cancelIcon} />, defaultValue: 'Input' },
};

const variants: TextFieldVariant[] = ['filled', 'outlined'];
const states: { name: string; props: Partial<TextFieldProps> }[] = [
  { name: 'Enabled', props: {} },
  { name: 'Error', props: { error: true } },
  { name: 'Disabled', props: { disabled: true } },
];
const configurations: { name: string; props: Partial<TextFieldProps> }[] = [
  { name: 'Input text', props: { defaultValue: 'Input' } },
  { name: 'Label text', props: {} },
];
const icons: { name: string; props: Partial<TextFieldProps> }[] = [
  { name: 'No icons', props: {} },
  { name: 'Leading', props: { leadingIcon: <Icon src={searchIcon} /> } },
  { name: 'Leading + trailing', props: { leadingIcon: <Icon src={searchIcon} />, trailingIcon: <Icon src={cancelIcon} /> } },
];

/** All styles, states, text configurations and icon combinations, mirroring the "Text field" page in Figma. Click a field to see its focused state. */
export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 40 }}>
      {variants.map((variant) => (
        <div key={variant} style={{ display: 'grid', gap: 32 }}>
          {icons.map((icon) =>
            configurations.map((config) => (
              <div key={`${icon.name}-${config.name}`} style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                {states.map((state) => (
                  <TextField
                    key={state.name}
                    {...args}
                    variant={variant}
                    {...icon.props}
                    {...config.props}
                    {...state.props}
                  />
                ))}
              </div>
            )),
          )}
        </div>
      ))}
    </div>
  ),
};
