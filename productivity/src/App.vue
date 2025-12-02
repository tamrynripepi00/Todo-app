<template>
  <div class="container">
    <h1>My Todo List</h1>

    <div class="input-row">
      <input
        v-model="newTodo"
        placeholder="Add a todo..."
        class="input"
      />
      <button @click="add" class="btn">Add</button>
    </div>

    <ul class="todo-list">
      <li v-for="(todo, index) in todos" :key="index" class="todo-item">
        {{ todo }}
      </li>
    </ul>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  data() {
    return {
      newTodo: ''
    };
  },

  computed: {
    ...mapGetters(['todos'])
  },

  methods: {
    ...mapActions(['addTodo']),

    add() {
      if (!this.newTodo.trim()) return;
      this.addTodo(this.newTodo);
      this.newTodo = '';
    }
  }
};
</script>

<style>
.container {
  max-width: 400px;
  margin: 40px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.input-row {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.btn {
  padding: 8px 16px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.btn:hover {
  background: #36966e;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  background: black;
  padding: 10px;
  margin-bottom: 8px;
  border-radius: 6px;
  border: 1px solid #eee;
}
</style>
