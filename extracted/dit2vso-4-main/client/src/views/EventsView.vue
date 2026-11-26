<script setup>
import { onMounted, ref } from 'vue'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

const events = ref([])
const selectedEvent = ref(null)
const errorMessage = ref('')

// Form fields (Ticket #21: Admin can give an event a graduating class)
const title = ref('')
const dateTime = ref('')
const graduatingClass = ref('')

const fetchEvents = async () => {
  try {
    const response = await fetch(`${apiBaseUrl}/events`)
    if (!response.ok) throw new Error(`Server error: ${response.status}`)
    events.value = await response.json()

    // Keep the selected event page updated if one is open
    if (selectedEvent.value) {
      selectedEvent.value =
        events.value.find((e) => e.id === selectedEvent.value.id) || null
    }
  } catch (err) {
    errorMessage.value = err.message
  }
}

const handleCreateEvent = async () => {
  errorMessage.value = ''
  try {
    const response = await fetch(`${apiBaseUrl}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title.value,
        dateTime: dateTime.value || null,
        graduatingClass: graduatingClass.value,
      }),
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Could not create event')
    }

    // Clear form and refresh list
    title.value = ''
    dateTime.value = ''
    graduatingClass.value = ''
    await fetchEvents()
    selectedEvent.value = data
  } catch (err) {
    errorMessage.value = err.message
  }
}

const handleUpdateClass = async () => {
  if (!selectedEvent.value) return
  errorMessage.value = ''
  try {
    const response = await fetch(`${apiBaseUrl}/events/${selectedEvent.value.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        graduatingClass: selectedEvent.value.graduatingClass,
      }),
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Could not update graduating class')
    }

    await fetchEvents()
  } catch (err) {
    errorMessage.value = err.message
  }
}

onMounted(fetchEvents)
</script>

<template>
  <div class="space-y-8">
    <!-- Ticket #21: Create Event with Graduating Class -->
    <section class="rounded-md border border-slate-200 bg-white p-6">
      <h1 class="text-2xl font-bold tracking-tight text-slate-900">
        Create Event & Assign Graduating Class
      </h1>

      <p v-if="errorMessage" class="mt-2 text-sm text-red-600">
        {{ errorMessage }}
      </p>

      <form class="mt-4 space-y-4" @submit.prevent="handleCreateEvent">
        <div>
          <label class="block text-sm font-medium text-slate-700">Event Title *</label>
          <input
            v-model="title"
            type="text"
            required
            placeholder="e.g. Graduation Ceremony"
            class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700">Date & Time</label>
          <input
            v-model="dateTime"
            type="datetime-local"
            class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700">
            Graduating Class
          </label>
          <input
            v-model="graduatingClass"
            type="text"
            placeholder="e.g. 2025 Software Development"
            class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          class="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Save Event
        </button>
      </form>
    </section>

    <!-- Event List (Click an event to view its Event Page) -->
    <section>
      <h2 class="text-xl font-semibold text-slate-900">Events</h2>
      <ul class="mt-3 divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
        <li
          v-for="event in events"
          :key="event.id"
          class="flex cursor-pointer items-center justify-between px-4 py-3 hover:bg-slate-50"
          @click="selectedEvent = { ...event }"
        >
          <div>
            <span class="mr-2 text-sm text-slate-400">#{{ event.id }}</span>
            <span class="font-medium text-slate-900">{{ event.title }}</span>
          </div>
          <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {{ event.graduatingClass || 'No class assigned' }}
          </span>
        </li>
      </ul>
    </section>

    <!-- Ticket #22: Event Page showing & editing the Graduating Class -->
    <section
      v-if="selectedEvent"
      class="rounded-md border border-slate-300 bg-white p-6 shadow-sm"
    >
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold text-slate-900">{{ selectedEvent.title }}</h2>
        <button
          type="button"
          class="text-sm text-slate-500 hover:text-slate-800"
          @click="selectedEvent = null"
        >
          Close
        </button>
      </div>

      <p class="mt-2 text-sm text-slate-600">
        <strong>Graduating Class:</strong>
        {{ selectedEvent.graduatingClass || 'Not set yet' }}
      </p>

      <div class="mt-4 flex gap-2">
        <input
          v-model="selectedEvent.graduatingClass"
          type="text"
          placeholder="e.g. 2025 Software Development"
          class="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          type="button"
          class="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          @click="handleUpdateClass"
        >
          Update Class
        </button>
      </div>
    </section>
  </div>
</template>