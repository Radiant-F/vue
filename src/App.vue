<script setup lang="ts">
import { ref } from 'vue'
import { useTodosStore, type Todo } from './stores/todos'

const store = useTodosStore()

const newText = ref('')
function submitTodo() {
  if (!newText.value.trim()) return
  store.addTodo(newText.value)
  newText.value = ''
}

const updateId = ref<number | null>(null)
const updatedText = ref<string>('')
function cancelUpdate(): void {
  updateId.value = null
  updatedText.value = ''
}
function initUpdate(targetTodo: Todo): void {
  updateId.value = targetTodo.id
  updatedText.value = targetTodo.text
}
function startUpdate() {
  if (!updatedText.value.trim() || !updateId.value) return
  store.updateTodo(updateId.value, updatedText.value)
  cancelUpdate()
}
</script>

<template>
  <main class="container">
    <h1>✨ Todo List</h1>

    <form @submit.prevent="submitTodo">
      <input v-model="newText" placeholder="What shall we do today?" />
      <button type="submit">Add</button>
    </form>

    <div v-for="(todo, index) in store.todos" :key="todo.id">
      <!-- Normal View -->
      <template v-if="updateId !== todo.id">
        <h2 :class="{ done: todo.done }">{{ index + 1 }}. {{ todo.text }}</h2>

        <div>
          <button @click="store.toggleTodo(todo.id)">Mark</button>
          <button @click="initUpdate(todo)" :disabled="todo.done">Update</button>
          <button @click="store.deleteTodo(todo.id)">Delete</button>
        </div>
      </template>

      <!-- Edit View -->
      <template v-else>
        <input v-model="updatedText" />

        <div>
          <button @click="startUpdate" :disabled="updatedText === ''">Save</button>
          <button @click="cancelUpdate">Cancel</button>
        </div>
      </template>
    </div>
  </main>
</template>

<style scoped>
.container {
  max-width: 400px;
  margin: 3rem auto;
  font-family: system-ui;
}

input {
  padding: 0.5rem;
  width: 70%;
}

button {
  padding: 0.5rem;
  margin-left: 0.5rem;
}

li {
  cursor: pointer;
  margin: 0.5rem 0;
}

.done {
  text-decoration: line-through;
  opacity: 0.6;
}
</style>
