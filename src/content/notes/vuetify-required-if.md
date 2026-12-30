---
title: Required If in Vuetify
description: A Vuetify validation rule that makes one field required only when another field matches a value.
published: 2020-07-12
tags:
  - Vuetify
---

Vuetify can validate a form with a `rules` array on each field. `required` is easy: the value has to be present. The awkward case is `required_if` — last name is required only when first name is a particular value, and optional otherwise.

Vee-Validate and Vuelidate both ship that rule. If you would rather not add a dependency for one conditional, a computed property can hold the rule instead.

## The form

Two fields. First name is always required. Last name is required only when first name is exactly `Prasad`.

```vue
<v-form ref="myform" v-model="formValidity">
  <v-text-field
    v-model="first_name"
    label="First name"
    :rules="[rules.required]"
  />
  <v-text-field
    v-model="last_name"
    label="Last name"
    :rules="requiredIfFirstName"
  />
  <v-btn @click="validate">Submit</v-btn>
</v-form>
```

## The rule

A computed property sees the current first name, so the last-name rule can change as the person types. Returning `true` means the field passes. Returning a string shows that string as the error.

```js
new Vue({
  el: "#app",
  vuetify: new Vuetify(),
  data: () => ({
    formValidity: true,
    first_name: "",
    last_name: "",
    rules: {
      required: (value) => !!value || "Required.",
    },
  }),
  computed: {
    requiredIfFirstName() {
      return [
        (value) => {
          if (this.first_name === "Prasad" && !value) {
            return "Last name is required";
          }
          return true;
        },
      ];
    },
  },
  methods: {
    validate() {
      if (this.$refs.myform.validate()) {
        this.alertText = "Form is valid.";
      } else {
        this.alertText = "Form is not valid.";
      }
    },
  },
});
```

The last-name field binds `:rules` to that computed property, not to a static array. That is the whole trick.

## When it stops paying off

One conditional field is a small computed property. A form with many fields that depend on each other becomes a pile of them, and each one closes over component state. At that point Vee-Validate's `required_if`, or the same idea in Vuelidate, is the clearer place for the rule to live.
