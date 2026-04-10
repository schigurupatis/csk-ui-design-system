import type { Meta, StoryObj } from '@storybook/react-vite'
import { CskButton } from './CskButton'

const meta: Meta<typeof CskButton> = {
    component: CskButton,
    title: 'components/CskButton'
}
export default meta;

type Story = StoryObj<typeof CskButton>

export const Primary: Story = {
    args: {
        label: 'Click Me',
        primary: true,
    }
}

export const Secondary: Story = {
    args: {
        label: 'Click Me',
        primary: false,
    }
}

