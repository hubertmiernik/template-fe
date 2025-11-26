import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Slider } from './slider';
import { Label } from './label';
import { Text } from './text';

const meta = {
  title: 'Forms/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    defaultValue: {
      control: 'object',
      description: 'Default value(s)',
    },
    min: {
      control: 'number',
      description: 'Minimum value',
    },
    max: {
      control: 'number',
      description: 'Maximum value',
    },
    step: {
      control: 'number',
      description: 'Step increment',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
    className: 'w-[300px]',
  },
};

export const WithLabel: Story = {
  render: () => {
    const [value, setValue] = useState([50]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex items-center justify-between">
          <Label>Volume</Label>
          <Text as="span" type="body" className="text-muted-foreground">{value[0]}%</Text>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          step={1}
        />
      </div>
    );
  },
};

export const Range: Story = {
  render: () => {
    const [value, setValue] = useState([25, 75]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex items-center justify-between">
          <Label>Price Range</Label>
          <Text as="span" type="body" className="text-muted-foreground">
            ${value[0]} - ${value[1]}
          </Text>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          step={1}
        />
      </div>
    );
  },
};

export const WithSteps: Story = {
  render: () => {
    const [value, setValue] = useState([50]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex items-center justify-between">
          <Label>Step: 10</Label>
          <Text as="span" type="body" className="text-muted-foreground">{value[0]}</Text>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          step={10}
        />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
    disabled: true,
    className: 'w-[300px]',
  },
};

export const CustomRange: Story = {
  render: () => {
    const [value, setValue] = useState([500]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex items-center justify-between">
          <Label>Budget</Label>
          <Text as="span" type="body" className="text-muted-foreground">${value[0]}</Text>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          min={0}
          max={1000}
          step={50}
        />
      </div>
    );
  },
};

export const FormExample: Story = {
  render: () => {
    const [brightness, setBrightness] = useState([70]);
    const [volume, setVolume] = useState([50]);
    const [temperature, setTemperature] = useState([20]);

    return (
      <div className="w-96 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Brightness</Label>
            <Text as="span" type="body" className="text-muted-foreground">{brightness[0]}%</Text>
          </div>
          <Slider
            value={brightness}
            onValueChange={setBrightness}
            max={100}
            step={1}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Volume</Label>
            <Text as="span" type="body" className="text-muted-foreground">{volume[0]}%</Text>
          </div>
          <Slider
            value={volume}
            onValueChange={setVolume}
            max={100}
            step={1}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Temperature</Label>
            <Text as="span" type="body" className="text-muted-foreground">{temperature[0]}°C</Text>
          </div>
          <Slider
            value={temperature}
            onValueChange={setTemperature}
            min={10}
            max={30}
            step={1}
          />
        </div>
      </div>
    );
  },
};
