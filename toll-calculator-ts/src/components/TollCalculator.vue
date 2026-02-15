<template>
    <div class="toll-calculator">
        <h1>Toll Calculator</h1>

        <div class="time-picker">
            <div class="time-input-group">
                <label for="start-time">Select Time:</label>
                <input
                    id="start-time"
                    v-model="selectedTime"
                    type="time"
                    @change="handleTimeSelected"
                />
            </div>
        </div>
        <div class="selected-times" v-if="times.length > 0">
            <h2>Selected Times:</h2>
            <ul>
                <li v-for="(time, index) in times" :key="index">
                    {{ time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
                    <button @click="removeTime(index)">Remove</button>
                </li>
            </ul>
            <button @click="clearTimes">Clear All</button>
        </div>
        <div class="selected-vehicle">
            <h2>Vehicle Type:</h2>
            <select v-model="selectedVehicle">
                <option v-for="vehicle in vehicles" :key="vehicle.id" :value="vehicle">{{ vehicle.type }}</option>
            </select>
        </div>
        <button @click="handleCalculateToll">Calculate Toll</button>
        <div class="total-toll">
            <h2>Total Toll: ${{ totalToll }}</h2>
        </div>
        <pre>{{ selectedVehicle }}</pre>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { calculateToll } from '@/utility/TollCalculatorService';
import { Vehicle, vehicles } from '@/types/Vehicle';

const selectedTime = ref<string | null>(null);
let selectedVehicle = ref<Vehicle | null>(null);
const totalToll = ref<number>(0);
const times = ref<Date[]>([]);
const addTime = (time: string): void => {
  const [hourStr, minuteStr] = time.split(":");
  const hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);


  const date = new Date();
  date.setHours(hour, minute, 0, 0);

  times.value.push(date);


};

const handleTimeSelected = (): void => {
  if (selectedTime.value) {
    addTime(selectedTime.value);
    selectedTime.value = null;
  }
};

const removeTime = (index: number): void => {
  times.value.splice(index, 1);
};

const clearTimes = (): void => {
  times.value = [];
};

const handleCalculateToll = (): void => {
    if (times.value.length === 0) {
    alert('Please select at least one time.');
    return;
  }

  if (!selectedVehicle.value) {
    alert('Please select a vehicle type.');
    return;
  }
  console.log(selectedVehicle)
 totalToll.value = calculateToll(times.value, selectedVehicle.value);
};
</script>

<style scoped>
.toll-calculator {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

h1 {
  margin-bottom: 2rem;
}

.time-picker {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}

.time-input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.time-input-group label {
  font-weight: 600;
  color: #333;
}

.time-input-group input {
  padding: 0.5rem 0.75rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
}

.date-input-group input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

.selected-times {
  margin-bottom: 2rem;
  padding: 1rem;
  background-color: #f0f8ff;
  border-left: 4px solid #007bff;
  border-radius: 4px;
  font-weight: 500;
  color: #333;
}

.selected-times h2 {
  margin-top: 0;
  margin-bottom: 1rem;
}

.selected-times ul {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
}

.selected-times li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #ddd;
}

.selected-times li:last-child {
  border-bottom: none;
}

.selected-times button {
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.selected-times button:hover {
  background-color: #ee5a52;
}

table {
  border-collapse: collapse;
  margin: 0 auto;
}

table th,
table td {
  padding: 0.75rem 1.5rem;
  border: 1px solid #ddd;
  text-align: center;
}

table th {
  background-color: #f5f5f5;
  font-weight: bold;
}

.selected-vehicle {
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>