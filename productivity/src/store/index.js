// src/store/index.js
import { createStore } from 'vuex';

const store = createStore({
  state: {
    todos: ['Cook', 'Code', 'Call of Duty']
  },

  getters: {
    todos(state) {
      return state.todos;
    }
  },

  mutations: {
    ADD_TODO(state, newTodo) {
      state.todos.push(newTodo);
    }
  },

  actions: {
    addTodo({ commit }, newTodo) {
      commit('ADD_TODO', newTodo);
    }
  }
});

export default store;