"use client";
import React, { ChangeEvent, FormEvent, useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./ TaskList";
import { Item } from "@/utils/types";
const intitialValue: Item = {
  id: "",
  title: "",
  isCompleted: false,
};
export default function TodoApp() {
  const [formData, setFormData] = useState<Item>(intitialValue);
  const [taskList, setTaskList] = useState<Item[]>([]);
  const [editTask, setEditTask] = useState<string>("");
  const [originalTaskList, setOriginalTaskList] = useState<Item[]>([]);
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type == "checkbox" ? checked : value,
    }));
  };
  const onToggleTask = (id: string) => {
    if (id) {
      const taskComplted = taskList.map((item) =>
        item.id == id ? { ...item, isCompleted: !item.isCompleted } : item
      );
      setTaskList(taskComplted);
      setOriginalTaskList(taskComplted);
    }
  };
  const onSubmitHandlers = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let newTask: Item;
    let updatedTasks: Item[] = [];
    if (editTask) {
      newTask = { ...formData, id: editTask };
      updatedTasks = originalTaskList.map((task) =>
        task.id === editTask ? newTask : task
      );
    } else {
      newTask = { ...formData, id: `${Date.now()}-${Math.random()}` };
      updatedTasks = [...originalTaskList, newTask];
    }
    setOriginalTaskList(updatedTasks);
    setTaskList(updatedTasks);
    setFormData(intitialValue);
    setEditTask("");
  };

  // filter the task
  const filterTask = (filterType: string) => {
    switch (filterType) {
      case "Pending":
        setTaskList(originalTaskList.filter((task) => !task.isCompleted));
        break;
      case "Completed":
        setTaskList(originalTaskList.filter((task) => task.isCompleted));
        break;
      default:
        setTaskList(originalTaskList);
        break;
    }
  };
  // delete task
  const deleteTask = (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (confirmDelete) {
      const updatedList = originalTaskList.filter((ele) => ele.id !== id);
      setOriginalTaskList(updatedList);
      setTaskList(updatedList);
    }
  };
  const updateTask = (item: Item) => {
    setEditTask(item.id);
    setFormData(item);
  };
  return (
    <div className="max-w-xl w-full p-6 mt-10 bg-white shadow-xl rounded-2xl mx-auto flex flex-col items-center space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Welcome to Todo App</h1>
      <div className="flex space-x-3">
        {["All", "Pending", "Completed"].map((item) => {
          const colorClass =
            item === "Pending"
              ? "bg-red-500 hover:bg-red-600"
              : item === "Completed"
              ? "bg-green-500 hover:bg-green-600"
              : "bg-blue-500 hover:bg-blue-600";
          return (
            <button
              key={item}
              onClick={() => filterTask(item)}
              className={`px-4 py-2 text-white rounded-md font-semibold text-sm transition ${colorClass}`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <div className="w-full">
        <AddTaskForm
          formData={formData}
          onChangeHandler={onChangeHandler}
          onSubmitHandlers={onSubmitHandlers}
          editTask={editTask}
        />
        <TaskList
          taskList={taskList}
          onToggleTask={onToggleTask}
          deleteTask={deleteTask}
          updateTask={updateTask}
        />
      </div>
    </div>
  );
}
