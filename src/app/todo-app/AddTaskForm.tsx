import { Item } from "@/utils/types";
import React, { ChangeEvent, FormEvent } from "react";

interface AddTaskFormProps {
  onChangeHandler: (e: ChangeEvent<HTMLInputElement>) => void;
  formData: Item;
  onSubmitHandlers: (e: FormEvent<HTMLFormElement>) => void;
  editTask: string;
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({
  onChangeHandler,
  onSubmitHandlers,
  formData,
  editTask,
}) => {
  return (
    <form
      onSubmit={onSubmitHandlers}
      className="flex items-center gap-4 w-full mt-4"
    >
      <input
        type="text"
        name="title"
        placeholder="Please enter task..."
        value={formData.title}
        onChange={onChangeHandler}
        className="p-3 border border-gray-300 rounded-md px-3 py-2 w-full sm:w-64 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          name="isCompleted"
          checked={formData.isCompleted}
          onChange={onChangeHandler}
          className="accent-green-500 w-4 h-4"
        />
        Completed
      </label>
      <button
        type="submit"
        disabled={formData.title ? false : true}
        className={`px-4 py-2 bg-blue-500 text-white rounded-md font-semibold text-sm transition 
        hover:bg-blue-600 ${
          !formData.title ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {editTask ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default AddTaskForm;
