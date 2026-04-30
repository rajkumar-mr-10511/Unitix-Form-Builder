# Dynamic form builder reference

This repository contains a small schema-driven form builder sample. It shows how to keep form rendering, conditional logic, validation, and submission payload creation driven by data instead of one-off form code.

## Why this pattern is efficient

- Define fields once in a schema and render them in any UI layer.
- Keep conditional visibility next to the field that depends on it.
- Reuse generic validation rules across many forms.
- Build submission payloads from visible fields so hidden conditional inputs do not leak stale values.

## Project layout

```text
examples/customerIntakeSchema.js  # Example dynamic form definition
src/formBuilder.js                # Framework-agnostic form helpers
test/formBuilder.test.js          # Executable behavior examples
```

## Form schema shape

Each form has sections, and each section has fields:

```js
{
  title: "Customer intake",
  sections: [
    {
      id: "contact",
      title: "Contact details",
      fields: [
        {
          name: "email",
          label: "Email",
          type: "email",
          validation: [
            { type: "required", message: "Enter an email address." },
            {
              type: "pattern",
              value: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
              message: "Enter a valid email address.",
            },
          ],
        },
      ],
    },
  ],
}
```

Add `visibleWhen` to a field when it should appear only after another field has a matching value:

```js
{
  name: "companyName",
  label: "Company name",
  type: "text",
  visibleWhen: { customerType: "business" },
  validation: [{ type: "required", message: "Enter the company name." }],
}
```

## Usage

```js
import { customerIntakeSchema } from "./examples/customerIntakeSchema.js";
import {
  buildSubmission,
  createInitialValues,
  updateField,
  validateValues,
} from "./src/formBuilder.js";

let values = createInitialValues(customerIntakeSchema);

const state = updateField(customerIntakeSchema, values, "customerType", "business");
values = state.values;

const errors = validateValues(customerIntakeSchema, values);

if (Object.keys(errors).length === 0) {
  const payload = buildSubmission(customerIntakeSchema, values);
  console.log(payload);
}
```

In a UI framework, render `getVisibleSections(schema, values)` and map field `type` values to local input components.

## Run tests

```sh
npm test
```
