import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function CheckboxDemo() {
  const [checked, setChecked] = React.useState(true);
  const [indeterminate, setIndeterminate] = React.useState<boolean | "indeterminate">("indeterminate");

  return (
    <div className="space-y-4">
      {/* With Label */}
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>

      {/* Different States */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox id="checked" checked={checked} onCheckedChange={(value) => setChecked(value === true)} />
          <Label htmlFor="checked">Checked (controlled)</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="unchecked" checked={false} />
          <Label htmlFor="unchecked">Unchecked</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="indeterminate"
            checked={indeterminate}
            onCheckedChange={(value) => setIndeterminate(value)}
          />
          <Label htmlFor="indeterminate">Indeterminate</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="disabled" disabled />
          <Label htmlFor="disabled">Disabled</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="disabled-checked" disabled checked />
          <Label htmlFor="disabled-checked">Disabled & Checked</Label>
        </div>
      </div>
    </div>
  );
}
