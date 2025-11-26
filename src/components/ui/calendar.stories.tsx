import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Calendar } from './calendar';
import { Label } from './label';
import { Button } from './button';
import type { DateRange } from 'react-day-picker';
import { Text } from './text';

const meta = {
  title: 'Forms/Calendar',
  component: Calendar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
      />
    );
  },
};

export const WithLabel: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="space-y-3">
        <Label>Select Date</Label>
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border"
        />
        {date && (
          <Text type="body" className="text-muted-foreground">
            Selected: {date.toLocaleDateString()}
          </Text>
        )}
      </div>
    );
  },
};

export const RangeSelection: Story = {
  render: () => {
    const [dateRange, setDateRange] = useState<DateRange | undefined>();
    return (
      <div className="space-y-3">
        <Label>Select Date Range</Label>
        <Calendar
          mode="range"
          selected={dateRange}
          onSelect={setDateRange}
          className="rounded-md border"
        />
        {dateRange?.from && (
          <Text type="body" className="text-muted-foreground">
            {dateRange.to ? (
              <>
                From: {dateRange.from.toLocaleDateString()} - To:{' '}
                {dateRange.to.toLocaleDateString()}
              </>
            ) : (
              <>From: {dateRange.from.toLocaleDateString()}</>
            )}
          </Text>
        )}
      </div>
    );
  },
};

export const DualMonth: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        numberOfMonths={2}
        className="rounded-md border"
      />
    );
  },
};

export const DualMonthRange: Story = {
  render: () => {
    const [dateRange, setDateRange] = useState<DateRange | undefined>();
    return (
      <div className="space-y-3">
        <Calendar
          mode="range"
          selected={dateRange}
          onSelect={setDateRange}
          numberOfMonths={2}
          className="rounded-md border"
        />
        {dateRange?.from && (
          <Text type="body" className="text-muted-foreground">
            {dateRange.to ? (
              <>
                From: {dateRange.from.toLocaleDateString()} - To:{' '}
                {dateRange.to.toLocaleDateString()}
              </>
            ) : (
              <>From: {dateRange.from.toLocaleDateString()}</>
            )}
          </Text>
        )}
      </div>
    );
  },
};

export const WithDisabledDates: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div className="space-y-3">
        <Label>Select Future Date</Label>
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={(date) =>
            date < new Date() || date < new Date('1900-01-01')
          }
          className="rounded-md border"
        />
        {date && (
          <Text type="body" className="text-muted-foreground">
            Selected: {date.toLocaleDateString()}
          </Text>
        )}
      </div>
    );
  },
};

export const WithFooter: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="space-y-3">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border"
        />
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDate(new Date())}
          >
            Today
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDate(undefined)}
          >
            Clear
          </Button>
        </div>
        {date && (
          <Text type="body" className="text-muted-foreground">
            Selected: {date.toLocaleDateString()}
          </Text>
        )}
      </div>
    );
  },
};

export const FormExample: Story = {
  render: () => {
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();

    return (
      <div className="w-full space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Label>Start Date</Label>
            <Calendar
              mode="single"
              selected={startDate}
              onSelect={setStartDate}
              className="rounded-md border"
            />
            {startDate && (
              <Text type="body" className="text-muted-foreground">
                {startDate.toLocaleDateString()}
              </Text>
            )}
          </div>
          <div className="space-y-3">
            <Label>End Date</Label>
            <Calendar
              mode="single"
              selected={endDate}
              onSelect={setEndDate}
              disabled={(date) =>
                startDate ? date < startDate : false
              }
              className="rounded-md border"
            />
            {endDate && (
              <Text type="body" className="text-muted-foreground">
                {endDate.toLocaleDateString()}
              </Text>
            )}
          </div>
        </div>
      </div>
    );
  },
};
