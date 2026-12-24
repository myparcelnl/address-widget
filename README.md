# MyParcel Address Widget

The MyParcel Address Widget is a set of address form fields for a webshop checkout or another
form. For an address in the Netherlands, it looks up the street and city from the postal code and
house number with the [MyParcel Address API](https://address.api.myparcel.nl/openapi.yaml). The
user can also override the street and city by hand.

The MyParcel WooCommerce plugin includes the Address Widget. Use this README to add it to your own project.

> [!NOTE]
> You need an active MyParcel account and API key to be able to use this package.

## Usage

The following instructions will help you to include the Address Widget in your project. Note there are various ways to include the widget, depending on your needs and not all of them are covered here.

### CDN

You can include the widget via a script tag. This is the easiest way to include the widget in your project.
Load Vue 3 first, and then mount the widget on an element:

```html
<body>
  <div id="myparcel-address-widget"></div>
  <link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/mypa-address-widget/dist/main.css" />
  <script src="https://cdn.jsdelivr.net/npm/vue@3"></script>
  <script src="https://cdn.jsdelivr.net/npm/mypa-address-widget/dist/main.iife.js"></script>
  <script>
    Vue.createApp(MyParcelAddressWidget.default, {
      config: {
        apiUrl: 'https://your-api-proxy.com',
        address: {countryCode: 'NL'},
      },
    }).mount('#myparcel-address-widget');
  </script>
</body>
```

The stylesheet is optional. It changes your whole page, not only the widget: it includes the
[Tailwind CSS reset](https://tailwindcss.com/docs/preflight), and its own styles for the `h1`,
`h2`, `input`, `textarea` and `label` elements.

### Using a package manager

You can also include the widget in your project by installing it via a package manager. This is the recommended way to include the widget in your project and gives you the most control.

```bash
pnpm add mypa-address-widget
```

```bash
yarn add mypa-address-widget
```

### Configuration

The configuration object has these properties. Each one is optional.

| Property            | Default                           | What it does                                                                                               |
| ------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `address`           | none                              | The initial address: `countryCode`, `postalCode`, `houseNumber`, `houseNumberSuffix`, `street` and `city`. |
| `apiKey`            | none                              | Your MyParcel API key. The widget sends it base64 encoded in the `Authorization` header.                   |
| `apiUrl`            | `https://address.api.myparcel.nl` | The base URL of the requests, such as the URL of your proxy.                                               |
| `apiRequestOptions` | none                              | Per request path, such as `'/addresses'`: `path` replaces the path, and `query` adds query parameters.     |
| `locale`            | `'en'`                            | The language of the widget: `'de'`, `'en'`, `'fr'` or `'nl'`.                                              |
| `appIdentifier`     | none                              | The name of this instance of the widget. See [App identifier](#app-identifier).                            |
| `classNames`        | none                              | Extra CSS classes, as arrays: `fieldWrapper` for the element around a field, and `input` for a text input. |
| `elements`          | none                              | `fieldWrapper` is the HTML element around a field. Without it, the widget uses `div`.                      |

The widget is visible only when `address.countryCode` is `'NL'`. There is no default country, and
you cannot choose a country within the widget itself. When `address` also has a `postalCode` and a
`houseNumber`, the widget looks up the address. Leave out an address field that has no value: the
widget rejects a configuration with an empty string in `address`.

#### API key and proxy

An API key in the configuration is visible to anyone who visits your website. Use `apiKey` only for
local testing. On a website, use a proxy server that adds the key, and set `apiUrl` to the proxy.
The widget sends a `GET` request to `<apiUrl>/addresses` with the query parameters `postalCode`,
`houseNumber`, `houseNumberSuffix` and `countryCode`.

#### Using events

Even though you can initialize the config with the `config` property, you will probably need to update some information in the widget after it has been initialized, or react to information from it.

##### Configuration update event

You can dispatch the `CONFIGURATION_UPDATE_EVENT` from your code whenever something in your application changes. This will update the widget with the new configuration.

If you provide a partial config object, only the properties that are present in the object will be updated. You can unset `apiKey` and `appIdentifier` with `null`. When a value is not valid, the widget logs an error and ignores the whole update.

```js
import {CONFIGURATION_UPDATE_EVENT} from 'mypa-address-widget';

const myConfig = {
  apiUrl: 'https://my-webshop.nl/proxy-api',
};

const changeCountry = (countryCode) => {
  const event = new CustomEvent(CONFIGURATION_UPDATE_EVENT, {
    detail: {
      config: {
        address: {countryCode},
      },
    },
  });
  document.dispatchEvent(event);
};
```

##### Validation error event

The widget dispatches `myparcel-validation-error` on `document` when the postal code or the house
number is not valid. It does not dispatch the event again when a new error replaces the old one.
`event.detail` has a `pointer`, which names the field, and a `detail`, which is the message.

```js
document.addEventListener('myparcel-validation-error', (event) => {
  console.warn('Address validation error:', event.detail);
});
```

This is useful if you want to give custom feedback to users or log validation issues.

##### Address selected event

The widget emits `address-selected` when the selected address changes. It emits the event in two ways:

- As a Vue event on the component. The value is the address, or `null` when there is no selected address.
- As a `CustomEvent` on `document`, with the name in `ADDRESS_SELECTED_EVENT`. `event.detail` has the
  fields of the address and the `appIdentifier`. When there is no selected address, it has only the
  `appIdentifier`.

An address has `street`, `houseNumber`, `postalCode`, `city`, `countryCode` and `postOfficeBox`. It can
also have `houseNumberSuffix`, `latitude`, `longitude` and `municipality`.

##### App identifier

In order to be able to add multiple instances of the widget on one page, you may optionally provide an appIdentifier to your config to only update that instance of it.

```js
import {CONFIGURATION_UPDATE_EVENT} from 'mypa-address-widget';

const myConfig = {
  apiUrl: 'https://my-webshop.nl/proxy-api',
  appIdentifier: 'my-app-identifier',
};

const changeCountry = (countryCode) => {
  const event = new CustomEvent(CONFIGURATION_UPDATE_EVENT, {
    detail: {
      appIdentifier: myConfig.appIdentifier,
      config: {
        address: {countryCode},
      },
    },
  });
  document.dispatchEvent(event);
};
```

#### Javascript API

If you include the widget in your project using a package manager, import the component and pass the
configuration object to its `config` property:

```vue
<script setup>
import TheAddressWidget from 'mypa-address-widget';
</script>
<template>
  <TheAddressWidget
    :config="{
      apiUrl: 'https://my-webshop.com/proxy-api',
      address: {countryCode: 'NL'},
    }" />
</template>
```

You can also pass optional CSS classes for the generated markup:

```js
const myConfig = {
  classNames: {
    fieldWrapper: ['form-row-wide'],
    input: ['input-text'],
  },
};
```

To style the widget, you can also use its CSS classes `myparcel-address-widget`, `validation-messages`
and `validation-message`.

### Implementation

The widget is a Vue component and can be used in both Vue and non-Vue projects. It is intended to be injected in an existing form, where you would need to add a collection point for the data emitted by this widget.
The most important event emitted is `address-selected`, which contains the validated address data, or the
address that the user typed.

Add `novalidate` to the form around the widget. Without it, the browser rejects the house number and
does not submit the form. Check in your own code that there is an address.

Some examples on how to listen to these events and use the emitted data:

#### Vue

```vue
<template>
  <h2>My checkout form</h2>
  <form
    novalidate
    @submit.prevent="doSubmit">
    <input
      type="text"
      name="name"
      placeholder="Name" />
    <input
      type="text"
      name="phone"
      placeholder="Phone number" />

    <h3>Shipping address</h3>
    <TheAddressWidget
      :config="shippingConfig"
      @address-selected="setShippingAddress" />

    <h3>Billing address</h3>
    <input
      type="checkbox"
      name="syncShipmentAndBilling"
      id="syncShipmentAndBilling"
      v-model="syncShipmentAndBilling" />
    <label for="syncShipmentAndBilling">Use the same address for billing</label>
    <TheAddressWidget
      :config="billingConfig"
      @address-selected="setBillingAddress"
      v-if="!syncShipmentAndBilling" />

    <button type="submit">Submit</button>
  </form>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import TheAddressWidget, {type Address} from 'mypa-address-widget';

const apiUrl = 'https://my-webshop.com/proxy-api';
const shippingConfig = {
  apiUrl,
  appIdentifier: 'shipping',
  address: {countryCode: 'NL' as const},
};
const billingConfig = {
  apiUrl,
  appIdentifier: 'billing',
  address: {countryCode: 'NL' as const},
};

const syncShipmentAndBilling = ref(false);
const billingAddress = ref<Address | null>(null);
const shippingAddress = ref<Address | null>(null);

const setShippingAddress = (data: Address | null) => {
  shippingAddress.value = data;
};
const setBillingAddress = (data: Address | null) => {
  billingAddress.value = data;
};
const doSubmit = () => {
  const billing = syncShipmentAndBilling.value
    ? shippingAddress.value
    : billingAddress.value;

  // Reject if the addresses are not filled in
  if (!shippingAddress.value || !billing) {
    return;
  }
  // Do something with the addresses
  fetch('/my-api-implementation/checkout', {
    method: 'POST',
    body: JSON.stringify({
      shippingAddress: shippingAddress.value,
      billingAddress: billing,
    }),
  });
};
</script>
```

## Vanilla JS / HTML

### HTML

```html
<html lang="en">
  <body>
    <h1>My checkout form</h1>
    <form
      action="/my-php-backend/checkout"
      method="POST"
      novalidate>
      <input
        type="text"
        name="name"
        placeholder="Name" />
      <input
        type="text"
        name="phone"
        placeholder="Phone number" />

      <h2>Shipping address</h2>
      <input
        type="hidden"
        name="shippingAddress"
        id="shippingAddress" />

      <!-- The widget will be displayed here, see javascript below! -->
      <div id="shipping-address-widget"></div>

      <h2>Billing address</h2>
      <input
        type="checkbox"
        name="syncShipmentAndBilling"
        id="syncShipmentAndBilling" />
      <label for="syncShipmentAndBilling">
        Use the same address for billing
      </label>

      <input
        type="hidden"
        name="billingAddress"
        id="billingAddress" />
      <!-- The widget will be displayed here, see javascript below! -->
      <div id="billing-address-widget"></div>

      <button type="submit">Submit</button>
    </form>
    <!-- Adding vue is required -->
    <script src="https://cdn.jsdelivr.net/npm/vue@3"></script>
    <script src="https://cdn.jsdelivr.net/npm/mypa-address-widget/dist/main.iife.js"></script>
    <script src="./my-script.js"></script>
  </body>
</html>
```

### my-script.js

```js
const {default: TheAddressWidget, ADDRESS_SELECTED_EVENT} =
  MyParcelAddressWidget;
const SHIPPING_ID = 'shipping-address-widget';
const BILLING_ID = 'billing-address-widget';

// Define a reusable factory function so we can have multiple apps
const mountWidget = (id) =>
  Vue.createApp(TheAddressWidget, {
    config: {
      appIdentifier: id,
      apiUrl: 'https://my-webshop.com/proxy-api',
      address: {countryCode: 'NL'},
    },
  }).mount(`#${id}`);

// Mount on shipping
mountWidget(SHIPPING_ID);
// Mount on billing
mountWidget(BILLING_ID);

const syncCheckbox = document.getElementById('syncShipmentAndBilling');
const addresses = {};

// Load the addresses into the hidden inputs. This assumes some backend script, like PHP, will handle the data when the form is submitted.
const updateInputs = () => {
  const billingSource = syncCheckbox.checked ? SHIPPING_ID : BILLING_ID;

  document.getElementById('shippingAddress').value =
    addresses[SHIPPING_ID] ?? '';
  document.getElementById('billingAddress').value =
    addresses[billingSource] ?? '';
  document.getElementById(BILLING_ID).hidden = syncCheckbox.checked;
};

// Listen for changes to the address
document.addEventListener(ADDRESS_SELECTED_EVENT, (event) => {
  // The identifier tells which widget was changed
  const {appIdentifier, ...address} = event.detail;

  addresses[appIdentifier] = address.street ? JSON.stringify(address) : '';
  updateInputs();
});

syncCheckbox.addEventListener('change', updateInputs);
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you open an issue or a pull request.
