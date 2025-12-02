Here you go — fully cleaned, formatted, and structured as a **README.md** file.

---

# 📦 Productivity Template (Vue 3 + Vite + Vuex)

This template helps you get started developing with **Vue 3** using **Vite**.

---

## 🚀 Project Setup

```sh
npm install
```

### ▶️ Compile & Hot-Reload for Development

```sh
npm run dev
```

### 📦 Compile & Minify for Production

```sh
npm run build
```

---

# ✨ Ty's Notes

## 1. Install Vue.js

```sh
npm create vue@latest
```

## 2. Install Vuex

```sh
npm install vuex@latest
```

## 3. Update `main.js`

Add:

```js
import store from './store'
app.use(store)
```

## 4. Create a Store Folder

```
src/store
```

## 5. Create `index.js` inside `/store`

```
src/store/index.js
```

Your store holds your app’s global data.

Template:

```js
import { createStore } from 'vuex'

const store = createStore({
  // State: Your application's data
  state: {},

  // Getters: Computed values (like computed properties)
  getters: {},

  // Mutations: The ONLY way to change state (must be synchronous)
  mutations: {},

  // Actions: Async logic → commit mutations
  actions: {}
})

export default store
```

---

# 🌿 Vue.js + Vuex Guide

A clean, beginner-friendly explanation of how Vue.js and Vuex work together.

## 🟢 What is Vue.js?

Vue.js is a JavaScript framework used to build UI with:

* Components
* Reactive data
* Single-file components (`.vue`)

## 🔵 What is Vuex?

Vuex is a **centralized state store** that:

* Holds shared data
* Lets components access data consistently
* Prevents messy data-passing between components

---

## 📁 Typical Project Structure

```
src/
  main.js
  store/
    index.js
  components/
    ExampleComponent.vue
  App.vue
```

---

## ⚙️ 1. Vuex Store Example (`src/store/index.js`)

```js
import { createStore } from 'vuex';

export default createStore({
  state: {
    count: 0
  },

  mutations: {
    increment(state) {
      state.count++;
    }
  },

  actions: {
    incrementCount({ commit }) {
      commit('increment');
    }
  },

  getters: {
    getCount(state) {
      return state.count;
    }
  }
});
```

### ✔️ What Each Part Does

| Part          | Purpose                              |
| ------------- | ------------------------------------ |
| **state**     | actual/global data                   |
| **mutations** | sync functions that update state     |
| **actions**   | async logic that commits mutations   |
| **getters**   | computed data derived from the state |

---

## ⚙️ 2. Register Store in `main.js`

```js
import { createApp } from 'vue';
import App from './App.vue';
import store from './store';

const app = createApp(App);

app.use(store);
app.mount('#app');
```

Now every component can access Vuex.

---

## 🧩 3. Using Vuex in Components

### Reading Data: State + Getters

```js
<script>
import { mapState, mapGetters } from 'vuex';

export default {
  computed: {
    ...mapState(['count']),
    ...mapGetters(['getCount'])
  }
}
</script>
```

Template:

```html
<p>Count: {{ count }}</p>
<p>Getter Count: {{ getCount }}</p>
```

### Updating Data: Actions

```js
<script>
import { mapActions } from 'vuex';

export default {
  methods: {
    ...mapActions(['incrementCount'])
  }
}
</script>
```

Button:

```html
<button @click="incrementCount">Increase</button>
```

---

# 🔄 Vue + Vuex Flow (Simplified)

1. Component reads state/getter
2. Component dispatches an action
3. Action commits a mutation
4. Mutation updates state
5. UI updates automatically

```
Component → Action → Mutation → State → UI
```

---

# 🔗 Vue.js Binding Notes

Binding = connecting your component to Vuex.

### Binding Summary

| What you need | How you bind   | Where you use it          |
| ------------- | -------------- | ------------------------- |
| **State**     | `mapState`     | `{{ count }}`             |
| **Getters**   | `mapGetters`   | `{{ getCount }}`          |
| **Actions**   | `mapActions`   | `@click="incrementCount"` |
| **Mutations** | `mapMutations` | `@click="increment"`      |

---

# ⚡ Final Explanation (Short)

Vue handles the UI.
Vuex manages shared data.
`main.js` connects them.

Components read state via computed properties and update state via actions.

---

