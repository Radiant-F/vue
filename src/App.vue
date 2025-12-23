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
  <main
    class="min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-blue-200 text-zinc-900 flex flex-col items-center justify-center p-2 sm:p-6"
  >
    <div
      class="w-full max-w-md space-y-4 rounded-3xl bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-8 transition-all duration-500 hover:scale-[1.03] hover:shadow-pink-400/40 relative overflow-visible mx-auto"
    >
      <span
        class="absolute -top-4 -left-4 w-12 h-12 sm:w-16 sm:h-16 bg-pink-400 border-4 border-black rounded-full z-0 animate-bounce-slow opacity-30"
      ></span>
      <h1
        class="text-xl sm:text-3xl font-extrabold tracking-wider text-black drop-shadow mb-4 animate-fade-in border-4 border-black rounded-xl px-2 sm:px-4 py-2 bg-yellow-200 shadow-[4px_4px_0_0_#000]"
      >
        ✨ Todo List
      </h1>

      <form @submit.prevent="submitTodo" class="flex flex-col gap-3 animate-fade-in">
        <input
          v-model="newText"
          placeholder="What shall we do today?"
          class="w-full rounded-xl bg-white border-4 border-black px-2 sm:px-4 py-2 text-zinc-900 placeholder-zinc-400 shadow-[2px_2px_0_0_#000] outline-none focus:ring-4 focus:ring-pink-400/60 focus:bg-yellow-100 transition-all duration-300 backdrop-blur-md font-semibold text-base sm:text-lg"
        />
        <button
          type="submit"
          class="mt-1 rounded-xl bg-pink-500 border-4 border-black hover:bg-pink-400 text-black font-extrabold px-2 sm:px-4 py-2 shadow-[2px_2px_0_0_#000] transition-all duration-300 focus:ring-4 focus:ring-pink-300/60 active:scale-95 active:shadow-none animate-bounce-micro"
        >
          Add
        </button>
      </form>
    </div>

    <div
      class="w-full max-w-4xl flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-stretch mt-4"
    >
      <div
        v-for="(todo, index) in store.todos"
        :key="todo.id"
        class="w-full sm:w-auto flex-1 animate-fade-in"
      >
        <!-- Normal View -->
        <template v-if="updateId !== todo.id">
          <div
            class="flex flex-col sm:flex-row items-center justify-between rounded-2xl bg-white border-4 border-black shadow-[4px_4px_0_0_#000] px-2 sm:px-4 py-3 mb-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-pink-400/30 relative overflow-visible group"
          >
            <span
              class="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-blue-300 border-4 border-black rounded-full z-0 opacity-20 group-hover:opacity-40 transition-all duration-300"
            ></span>
            <h2
              :class="[
                'text-base sm:text-lg font-bold transition-all duration-300',
                todo.done ? 'line-through opacity-60' : '',
                'z-10',
              ]"
            >
              {{ index + 1 }}. {{ todo.text }}
            </h2>
            <div class="flex gap-2 z-10 mt-2 sm:mt-0">
              <button
                @click="store.toggleTodo(todo.id)"
                class="rounded-lg bg-green-400 border-4 border-black hover:bg-green-300 text-black px-2 sm:px-3 py-1 font-bold transition-all duration-200 shadow-[2px_2px_0_0_#000] focus:ring-2 focus:ring-green-300/60 active:scale-95 animate-bounce-micro text-xs sm:text-base"
              >
                Mark
              </button>
              <button
                @click="initUpdate(todo)"
                :disabled="todo.done"
                class="rounded-lg bg-blue-400 border-4 border-black hover:bg-blue-300 text-black px-2 sm:px-3 py-1 font-bold transition-all duration-200 shadow-[2px_2px_0_0_#000] focus:ring-2 focus:ring-blue-300/60 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed animate-bounce-micro text-xs sm:text-base"
              >
                Update
              </button>
              <button
                @click="store.deleteTodo(todo.id)"
                class="rounded-lg bg-red-400 border-4 border-black hover:bg-red-300 text-black px-2 sm:px-3 py-1 font-bold transition-all duration-200 shadow-[2px_2px_0_0_#000] focus:ring-2 focus:ring-red-300/60 active:scale-95 animate-bounce-micro text-xs sm:text-base"
              >
                Delete
              </button>
            </div>
          </div>
        </template>

        <!-- Edit View -->
        <template v-else>
          <div
            class="flex flex-col sm:flex-row items-center justify-between rounded-2xl bg-yellow-100 border-4 border-black shadow-[4px_4px_0_0_#000] px-2 sm:px-4 py-3 mb-2 animate-fade-in"
          >
            <input
              v-model="updatedText"
              class="w-full sm:w-2/3 rounded-xl bg-white border-4 border-black px-2 sm:px-3 py-2 text-zinc-900 placeholder-zinc-400 shadow-[2px_2px_0_0_#000] outline-none focus:ring-4 focus:ring-pink-400/60 focus:bg-yellow-100 transition-all duration-300 backdrop-blur-md mr-0 sm:mr-2 font-semibold text-base sm:text-lg"
            />
            <div class="flex gap-2 mt-2 sm:mt-0">
              <button
                @click="startUpdate"
                :disabled="updatedText === ''"
                class="rounded-lg bg-pink-400 border-4 border-black hover:bg-pink-300 text-black px-2 sm:px-3 py-1 font-bold transition-all duration-200 shadow-[2px_2px_0_0_#000] focus:ring-2 focus:ring-pink-300/60 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed animate-bounce-micro text-xs sm:text-base"
              >
                Save
              </button>
              <button
                @click="cancelUpdate"
                class="rounded-lg bg-zinc-400 border-4 border-black hover:bg-zinc-300 text-black px-2 sm:px-3 py-1 font-bold transition-all duration-200 shadow-[2px_2px_0_0_#000] focus:ring-2 focus:ring-zinc-300/60 active:scale-95 animate-bounce-micro text-xs sm:text-base"
              >
                Cancel
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>
  </main>
</template>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fade-in 0.7s cubic-bezier(0.77, 0, 0.175, 1) both;
}
@keyframes bounce-micro {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px) scale(1.04);
  }
}
.animate-bounce-micro {
  animation: bounce-micro 0.4s cubic-bezier(0.77, 0, 0.175, 1) 1;
}
@keyframes bounce-slow {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px) scale(1.08);
  }
}
.animate-bounce-slow {
  animation: bounce-slow 2.5s infinite cubic-bezier(0.77, 0, 0.175, 1);
}
</style>
