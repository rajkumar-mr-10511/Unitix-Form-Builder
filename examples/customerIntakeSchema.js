export const customerIntakeSchema = {
  title: "Customer intake",
  description: "A compact schema that can drive React, Vue, Svelte, or server-rendered forms.",
  sections: [
    {
      id: "contact",
      title: "Contact details",
      fields: [
        {
          name: "fullName",
          label: "Full name",
          type: "text",
          autocomplete: "name",
          validation: [
            { type: "required", message: "Enter the customer's full name." },
            { type: "minLength", value: 2, message: "Use at least two characters." },
          ],
        },
        {
          name: "email",
          label: "Email",
          type: "email",
          autocomplete: "email",
          validation: [
            { type: "required", message: "Enter an email address." },
            {
              type: "pattern",
              value: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
              message: "Enter a valid email address.",
            },
          ],
        },
        {
          name: "customerType",
          label: "Customer type",
          type: "select",
          defaultValue: "individual",
          options: [
            { label: "Individual", value: "individual" },
            { label: "Business", value: "business" },
          ],
          validation: [
            {
              type: "oneOf",
              values: ["individual", "business"],
              message: "Choose a valid customer type.",
            },
          ],
        },
      ],
    },
    {
      id: "business",
      title: "Business details",
      fields: [
        {
          name: "companyName",
          label: "Company name",
          type: "text",
          visibleWhen: { customerType: "business" },
          validation: [{ type: "required", message: "Enter the company name." }],
        },
        {
          name: "teamSize",
          label: "Team size",
          type: "select",
          visibleWhen: { customerType: "business" },
          options: [
            { label: "1-10", value: "1-10" },
            { label: "11-50", value: "11-50" },
            { label: "51+", value: "51+" },
          ],
        },
      ],
    },
    {
      id: "preferences",
      title: "Preferences",
      fields: [
        {
          name: "interests",
          label: "Interests",
          type: "multiselect",
          options: [
            { label: "Product updates", value: "updates" },
            { label: "Research interviews", value: "research" },
            { label: "Pricing", value: "pricing" },
          ],
        },
        {
          name: "acceptsMarketing",
          label: "Send occasional product updates",
          type: "checkbox",
          defaultValue: true,
        },
      ],
    },
  ],
};
