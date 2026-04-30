import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { customerIntakeSchema } from "../examples/customerIntakeSchema.js";
import {
  buildSubmission,
  createInitialValues,
  getVisibleSections,
  updateField,
  validateValues,
} from "../src/formBuilder.js";

describe("dynamic form builder reference", () => {
  it("creates initial values from field defaults and types", () => {
    assert.deepEqual(createInitialValues(customerIntakeSchema), {
      fullName: "",
      email: "",
      customerType: "individual",
      companyName: "",
      teamSize: "",
      interests: [],
      acceptsMarketing: true,
    });
  });

  it("shows conditional sections only when their conditions match", () => {
    const values = createInitialValues(customerIntakeSchema);

    assert.deepEqual(
      getVisibleSections(customerIntakeSchema, values).map((section) => section.id),
      ["contact", "preferences"],
    );

    const businessState = updateField(customerIntakeSchema, values, "customerType", "business");

    assert.deepEqual(
      businessState.visibleSections.map((section) => section.id),
      ["contact", "business", "preferences"],
    );
  });

  it("validates only visible fields", () => {
    const values = {
      ...createInitialValues(customerIntakeSchema),
      fullName: "Ada Lovelace",
      email: "ada@example.com",
    };

    assert.deepEqual(validateValues(customerIntakeSchema, values), {});

    const businessValues = {
      ...values,
      customerType: "business",
    };

    assert.deepEqual(validateValues(customerIntakeSchema, businessValues), {
      companyName: "Enter the company name.",
    });
  });

  it("builds a submission payload from visible fields", () => {
    const values = {
      ...createInitialValues(customerIntakeSchema),
      fullName: "Grace Hopper",
      email: "grace@example.com",
      companyName: "Hidden until business is selected",
    };

    assert.deepEqual(buildSubmission(customerIntakeSchema, values), {
      fullName: "Grace Hopper",
      email: "grace@example.com",
      customerType: "individual",
      interests: [],
      acceptsMarketing: true,
    });
  });
});
