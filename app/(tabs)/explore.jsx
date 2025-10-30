import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, Modal, TextInput, Button, StyleSheet, Alert, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import * as Location from "expo-location";

// OpenWeatherMap API key
const WEATHER_API_KEY = "012d3df771f7f08b3c8db13c31cba047";

export default function WeatherTasksCalendar() {
  const [tasks, setTasks] = useState({});
  const [weather, setWeather] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    loadTasks();
    fetchWeatherData();
  }, []);

  const loadTasks = async () => {
    const stored = await AsyncStorage.getItem("tasks");
    if (stored) setTasks(JSON.parse(stored));
  };

  const saveTasks = async (updatedTasks) => {
    setTasks(updatedTasks);
    await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const fetchWeatherData = async () => {
    const cached = await AsyncStorage.getItem("weather");
    const cacheTime = await AsyncStorage.getItem("weatherCacheTime");
    const now = new Date().getTime();

    if (cached && cacheTime && now - parseInt(cacheTime) < 24 * 60 * 60 * 1000) {
      setWeather(JSON.parse(cached));
      return;
    }

    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission denied", "Cannot access location for weather");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${loc.coords.latitude}&lon=${loc.coords.longitude}&units=metric&appid=${WEATHER_API_KEY}`);
    const data = await res.json();

    const daily = {};
    // Only take next 5 days
    for (let i = 0; i < 5; i++) {
      const forecast = data.list[i * 8]; // 8 readings per day (3-hour intervals)
      const dateStr = forecast.dt_txt.split(" ")[0];
      daily[dateStr] = {
        temp: forecast.main.temp,
        icon: `http://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`,
        desc: forecast.weather[0].description,
      };
    }

    console.log(daily)
    setWeather(daily);
    await AsyncStorage.setItem("weather", JSON.stringify(daily));
    await AsyncStorage.setItem("weatherCacheTime", now.toString());
  };

  const addTask = async () => {
    if (!newTask) return;
    const updatedTasks = { ...tasks };
    if (!updatedTasks[selectedDate]) updatedTasks[selectedDate] = [];
    const taskObj = { id: Math.random().toString(), description: newTask };
    updatedTasks[selectedDate].push(taskObj);
    await saveTasks(updatedTasks);
    scheduleNotification(taskObj, selectedDate);
    setNewTask("");
    setModalVisible(false);
  };

  const scheduleNotification = async (task, date) => {
    const dateTime = new Date(date);
    dateTime.setHours(9, 0, 0);
    await Notifications.scheduleNotificationAsync({
      content: { title: "Task Reminder", body: task.description },
      trigger: dateTime,
    });
  };

  const deleteTask = async (taskId, date) => {
    const updatedTasks = { ...tasks };
    updatedTasks[date] = updatedTasks[date].filter((t) => t.id !== taskId);
    await saveTasks(updatedTasks);
  };

  const renderDay = (dateStr) => {
    const dayWeather = weather[dateStr];
    const dayTasks = tasks[dateStr] || [];
    return (
      <TouchableOpacity
        key={dateStr}
        style={styles.dayCard}
        onPress={() => {
          setSelectedDate(dateStr);
          setModalVisible(true);
        }}
      >
        <Text style={{ fontWeight: "bold" }}>{dateStr.split("-")[2]}</Text>
        {dayWeather && <Text>{dayWeather.temp}°C</Text>}
        {dayTasks.length > 0 && <Text>{dayTasks.length} tasks</Text>}
        <Image source={{ uri: dayWeather ? dayWeather.icon : "" }} style={styles.weatherIcon} />
      </TouchableOpacity>
    );
  };

  const generateNext5Days = () => {
    const days = [];
    const now = new Date();
    for (let i = 0; i < 5; i++) {
      const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
        .toISOString()
        .split("T")[0];
      days.push(renderDay(day));
    }
    return days;
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 12 }}>Weather & Tasks (Next 5 Days)</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
        {generateNext5Days()}
      </View>

      <Modal visible={modalVisible} animationType="slide">
        <View style={{ flex: 1, padding: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12 }}>Tasks & Weather: {selectedDate}</Text>
          {weather[selectedDate] && (
            <Text>
              {weather[selectedDate].temp}°C - {weather[selectedDate].desc}
            </Text>
          )}
          <FlatList
            data={tasks[selectedDate] || []}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.taskItem}>
                <Text>{item.description}</Text>
                <Button title="Delete" onPress={() => deleteTask(item.id, selectedDate)} />
              </View>
            )}
          />
          <TextInput placeholder="New Task" value={newTask} onChangeText={setNewTask} style={styles.input} />
          <Button title="Add Task" onPress={addTask} />
          <Button title="Close" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  dayCard: {
    width: "18%",
    height: 80,
    marginVertical: 6,
    padding: 4,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginVertical: 12,
    borderRadius: 8,
  },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 8,
    marginVertical: 4,
    backgroundColor: "#e0e0e0",
    borderRadius: 6,
  },
  weatherIcon:{
    width: 30,
    height: 30
  }
});
