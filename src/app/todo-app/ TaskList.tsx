"use client";
import { Item } from "@/utils/types";
import React from "react";

interface TaskListProps {
  taskList: Item[];
  onToggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (item: Item) => void;
}
const TaskList: React.FC<TaskListProps> = ({
  taskList,
  onToggleTask,
  deleteTask,
  updateTask,
}) => {
  return (
    <div className="mt-4 space-y-3 w-full">
      {taskList.length > 0 ? (
        taskList.map((item) => (
          <div
            key={item.id}
            className="flex justify-between
            p-2 border rounded-md"
          >
            <div className=" flex items-center gap-2 ">
              <input
                type="checkbox"
                checked={item.isCompleted}
                onChange={() => onToggleTask(item.id)}
                className="w-5 h-5 accent-green-500 cursor-pointer"
              />
              <span
                className={`text-lg ${
                  item.isCompleted
                    ? "text-green-600 line-through"
                    : "text-gray-800"
                }`}
              >
                {item.title}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateTask(item)}
                disabled={item.isCompleted ? true : false}
                className={`bg-blue-500 text-white pl-2 pr-2 p-1.5 rounded-md font-semibold text-sm  hover:bg-blue-600 ${
                  item.isCompleted ? "opacity-50 cursor-not-allowed" : ""
                }  transition`}
              >
                Edit
              </button>
              <button
                onClick={() => deleteTask(item.id)}
                className=" bg-red-500 text-white pl-2 pr-2 p-1.5 rounded-md font-semibold text-sm hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="flex items-center justify-center border p-2 rounded-md">
          No Records Found...
        </div>
      )}
    </div>
  );
};

export default TaskList;
