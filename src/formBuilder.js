const validators = {
  required(value) {
    if (Array.isArray(value)) {
      return value.length > 0;
    }

    return value !== undefined && value !== null && String(value).trim() !== "";
  },
  minLength(value, rule) {
    if (value === undefined || value === null || value === "") {
      return true;
    }

    return String(value).length >= rule.value;
  },
  pattern(value, rule) {
    if (value === undefined || value === null || value === "") {
      return true;
    }

    return new RegExp(rule.value).test(String(value));
  },
  oneOf(value, rule) {
    if (value === undefined || value === null || value === "") {
      return true;
    }

    return rule.values.includes(value);
  },
};

function isFieldVisible(field, values) {
  if (!field.visibleWhen) {
    return true;
  }

  return Object.entries(field.visibleWhen).every(([name, expected]) => values[name] === expected);
}

function normalizeDefaultValue(field) {
  if (Object.hasOwn(field, "defaultValue")) {
    return field.defaultValue;
  }

  if (field.type === "checkbox") {
    return false;
  }

  if (field.type === "multiselect") {
    return [];
  }

  return "";
}

export function createInitialValues(schema) {
  return schema.sections.reduce((values, section) => {
    for (const field of section.fields) {
      values[field.name] = normalizeDefaultValue(field);
    }

    return values;
  }, {});
}

export function getVisibleSections(schema, values) {
  return schema.sections
    .map((section) => ({
      ...section,
      fields: section.fields.filter((field) => isFieldVisible(field, values)),
    }))
    .filter((section) => section.fields.length > 0);
}

export function validateValues(schema, values) {
  const errors = {};

  for (const section of getVisibleSections(schema, values)) {
    for (const field of section.fields) {
      for (const rule of field.validation ?? []) {
        const validator = validators[rule.type];

        if (!validator) {
          throw new Error(`Unknown validation rule: ${rule.type}`);
        }

        if (!validator(values[field.name], rule)) {
          errors[field.name] = rule.message;
          break;
        }
      }
    }
  }

  return errors;
}

export function buildSubmission(schema, values) {
  return getVisibleSections(schema, values).reduce((payload, section) => {
    for (const field of section.fields) {
      payload[field.name] = values[field.name];
    }

    return payload;
  }, {});
}

export function updateField(schema, values, fieldName, value) {
  const nextValues = {
    ...values,
    [fieldName]: value,
  };

  return {
    values: nextValues,
    visibleSections: getVisibleSections(schema, nextValues),
    errors: validateValues(schema, nextValues),
    payload: buildSubmission(schema, nextValues),
  };
}
