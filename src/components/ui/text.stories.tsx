import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './text';

const meta = {
  title: 'Typography/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['caption', 'body', 'lead', 'subtitle', 'title', 'heading'],
      description: 'Text type/size',
    },
    weight: {
      control: 'select',
      options: ['light', 'normal', 'medium', 'semibold', 'bold'],
      description: 'Font weight',
    },
    italic: {
      control: 'boolean',
      description: 'Italic style',
    },
    as: {
      control: 'select',
      options: ['p', 'span', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'label'],
      description: 'HTML element to render',
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleText = 'The quick brown fox jumps over the lazy dog';

// Types
export const Heading: Story = {
  args: {
    type: 'heading',
    as: 'h1',
    children: sampleText,
  },
};

export const Title: Story = {
  args: {
    type: 'title',
    as: 'h2',
    children: sampleText,
  },
};

export const Subtitle: Story = {
  args: {
    type: 'subtitle',
    as: 'h3',
    children: sampleText,
  },
};

export const Lead: Story = {
  args: {
    type: 'lead',
    children: sampleText,
  },
};

export const Body: Story = {
  args: {
    type: 'body',
    children: sampleText,
  },
};

export const Caption: Story = {
  args: {
    type: 'caption',
    children: sampleText,
  },
};

// Weights
export const Light: Story = {
  args: {
    weight: 'light',
    children: sampleText,
  },
};

export const Normal: Story = {
  args: {
    weight: 'normal',
    children: sampleText,
  },
};

export const Medium: Story = {
  args: {
    weight: 'medium',
    children: sampleText,
  },
};

export const Semibold: Story = {
  args: {
    weight: 'semibold',
    children: sampleText,
  },
};

export const Bold: Story = {
  args: {
    weight: 'bold',
    children: sampleText,
  },
};

// Styles
export const Italic: Story = {
  args: {
    italic: true,
    children: sampleText,
  },
};

export const BoldItalic: Story = {
  args: {
    weight: 'bold',
    italic: true,
    children: sampleText,
  },
};

// All Types Showcase
export const AllTypes: Story = {
  render: () => (
    <div className="space-y-3 max-w-2xl">
      <Text type="heading" as="h1">
        Heading - Large display text for page titles
      </Text>
      <Text type="title" as="h2">
        Title - Section titles and important headings
      </Text>
      <Text type="subtitle" as="h3">
        Subtitle - Subsection headings
      </Text>
      <Text type="lead">
        Lead - Emphasized paragraph text for introductions
      </Text>
      <Text type="body">
        Body - Regular paragraph text for main content
      </Text>
      <Text type="caption">
        Caption - Small text for labels, captions, and footnotes
      </Text>
    </div>
  ),
};

// All Weights Showcase
export const AllWeights: Story = {
  render: () => (
    <div className="space-y-2">
      <Text weight="light">Light - Lightweight text appearance</Text>
      <Text weight="normal">Normal - Default font weight</Text>
      <Text weight="medium">Medium - Slightly emphasized text</Text>
      <Text weight="semibold">Semibold - More emphasized text</Text>
      <Text weight="bold">Bold - Strongly emphasized text</Text>
    </div>
  ),
};

// Complex Examples
export const Article: Story = {
  render: () => (
    <div className="space-y-4 max-w-2xl">
      <Text type="heading" as="h1" weight="bold">
        Understanding Typography
      </Text>
      <Text type="lead">
        Typography is the art and technique of arranging type to make written
        language legible, readable, and appealing when displayed.
      </Text>
      <Text type="title" as="h2" weight="semibold">
        The Importance of Hierarchy
      </Text>
      <Text type="body">
        A clear typographic hierarchy helps readers navigate your content
        efficiently. It guides the eye through the page and helps users
        understand the relative importance of different sections.
      </Text>
      <Text type="subtitle" as="h3" weight="medium">
        Best Practices
      </Text>
      <Text type="body">
        Use consistent type scales, maintain appropriate line heights, and
        ensure sufficient contrast between text and background for optimal
        readability.
      </Text>
      <Text type="caption" italic>
        Last updated: January 2025
      </Text>
    </div>
  ),
};

export const MixedWeights: Story = {
  render: () => (
    <div className="space-y-3">
      <Text type="title" weight="bold">
        Product Features
      </Text>
      <div className="space-y-2">
        <Text weight="semibold">Fast Performance</Text>
        <Text weight="normal">
          Experience lightning-fast load times and smooth interactions.
        </Text>
      </div>
      <div className="space-y-2">
        <Text weight="semibold">Secure by Default</Text>
        <Text weight="normal">
          Built with security best practices from the ground up.
        </Text>
      </div>
      <div className="space-y-2">
        <Text weight="semibold">Easy to Use</Text>
        <Text weight="normal">
          Intuitive interface designed for users of all skill levels.
        </Text>
      </div>
    </div>
  ),
};

export const InlineElements: Story = {
  render: () => (
    <Text type="body">
      This is a paragraph with{' '}
      <Text as="span" weight="bold">
        bold text
      </Text>
      ,{' '}
      <Text as="span" italic>
        italic text
      </Text>
      , and{' '}
      <Text as="span" weight="bold" italic>
        bold italic text
      </Text>{' '}
      all inline.
    </Text>
  ),
};

export const Semantic: Story = {
  render: () => (
    <div className="space-y-4">
      <Text type="heading" as="h1">
        Main Page Heading (h1)
      </Text>
      <Text type="title" as="h2">
        Section Heading (h2)
      </Text>
      <Text type="subtitle" as="h3">
        Subsection Heading (h3)
      </Text>
      <Text type="body" as="p">
        Paragraph text (p)
      </Text>
      <Text type="caption" as="span">
        Inline span element (span)
      </Text>
    </div>
  ),
};
