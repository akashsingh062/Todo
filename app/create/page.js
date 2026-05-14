"use client";
import { useState, useMemo, useEffect } from "react";
import axios from "axios";

import {
  PRIORITY_ORDER,
  BLANK_FORM,
  SORT_OPTIONS,
} from "@/components/todo/todoConstants";
import TodoProgressBar from "@/components/todo/TodoProgressBar";
import TodoControls from "@/components/todo/TodoControls";
import TodoCard from "@/components/todo/TodoCard";
import TodoModal from "@/components/todo/TodoModal";
import TodoForm from "@/components/todo/TodoForm";

const btnGhost = "flex-1 py-3 rounded-xl text-sm font-semibold text-white/60 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200";
const btnPrimary = "flex-1 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_4px_18px_rgba(79,172,254,0.35)] hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(79,172,254,0.5)] transition-all duration-300";

export default function CreateTodoPage() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await axios.get('/api/todo');
        setTodos(res.data.todos || []);
      } catch (error) {
        console.error("Failed to fetch todos", error);
      }
    };
    fetchTodos();
  }, []);

  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState(BLANK_FORM);
  const [addError, setAddError] = useState("");

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState(BLANK_FORM);
  const [editError, setEditError] = useState("");

  const completedCount = todos.filter((t) => t.completed).length;

  const visible = useMemo(() => {
    let list = todos.filter((t) => {
      if (filter === "Active") return !t.completed;
      if (filter === "Completed") return t.completed;
      return true;
    });
    switch (sortBy) {
      case "date-asc": return [...list].sort((a, b) => (a.dueDate || "9999") > (b.dueDate || "9999") ? 1 : -1);
      case "date-desc": return [...list].sort((a, b) => (a.dueDate || "") < (b.dueDate || "") ? 1 : -1);
      case "priority-asc": return [...list].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
      case "priority-desc": return [...list].sort((a, b) => PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority]);
      default: return list;
    }
  }, [todos, filter, sortBy]);

  const handleDelete = async (id) => {
    setTodos((p) => p.filter((t) => (t._id || t.id) !== id));
    try {
      await axios.delete(`/api/todo/${id}`);
    } catch (error) {
      console.error("Failed to delete todo", error);
    }
  }

  const handleToggle = async (id) => {
    const targetTodo = todos.find((t) => (t._id || t.id) === id);
    if (!targetTodo) return;
    
    const newCompletedState = !targetTodo.completed;

    setTodos((p) => p.map((t) => (t._id || t.id) === id ? { ...t, completed: newCompletedState } : t));
    
    try {
      await axios.patch(`/api/todo/${id}`, { completed: newCompletedState });
    } catch (error) {
      console.error("Failed to toggle todo", error);
    }
  }

  const openAdd = () => { setAddForm(BLANK_FORM); setAddError(""); setShowAdd(true); };
  const closeAdd = () => { setShowAdd(false); setAddError(""); };
  const handleAdd = async () => {
    if (!addForm.title.trim()) { setAddError("Title is required."); return; }
    const newTodoData = { ...addForm, title: addForm.title.trim(), description: addForm.description.trim(), completed: false };
    
    const tempId = Date.now();
    setTodos((p) => [{ _id: tempId, ...newTodoData }, ...p]);
    closeAdd();

    try {
      const res = await axios.post('/api/todo', newTodoData);
      if (res.data.todo) {
        setTodos((p) => p.map(t => t._id === tempId ? res.data.todo : t));
      }
    } catch (error) {
      console.error("Failed to add todo", error);
      setTodos((p) => p.filter(t => t._id !== tempId));
    }
  };

  const openEdit = (todo) => {
    setEditId(todo._id || todo.id);
    setEditForm({ title: todo.title, description: todo.description, category: todo.category, priority: todo.priority, dueDate: todo.dueDate });
    setEditError("");
  };
  const closeEdit = () => { setEditId(null); setEditError(""); };
  const handleEdit = async () => {
    if (!editForm.title.trim()) { setEditError("Title is required."); return; }
    const updatedData = { ...editForm, title: editForm.title.trim(), description: editForm.description.trim() };
    
    setTodos((p) => p.map((t) => (t._id || t.id) === editId ? { ...t, ...updatedData } : t));
    closeEdit();

    try {
      await axios.patch(`/api/todo/${editId}`, updatedData);
    } catch (error) {
      console.error("Failed to edit todo", error);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-cyan-500/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-10 md:py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              My{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Todos
              </span>
            </h1>
            <p className="text-white/40 text-sm mt-1 font-medium">
              {completedCount} of {todos.length} tasks completed
            </p>
          </div>
          <button
            id="open-add-todo"
            onClick={openAdd}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white text-sm bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_4px_18px_rgba(79,172,254,0.4)] hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(79,172,254,0.55)] transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Todo
          </button>
        </div>

        <TodoProgressBar completed={completedCount} total={todos.length} />

        <TodoControls
          filter={filter}
          onFilterChange={setFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 rounded-2xl border border-white/10 bg-white/5">
            <div className="h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 text-3xl">✅</div>
            <p className="text-white/50 font-semibold text-lg">No todos here</p>
            <p className="text-white/30 text-sm mt-1">
              {filter === "Completed" ? "Complete some tasks first!" : "Click 'Add Todo' to get started."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {visible.map((todo) => (
              <TodoCard
                key={todo._id || todo.id}
                todo={todo}
                onToggle={handleToggle}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {showAdd && (
        <TodoModal
          onClose={closeAdd}
          title={<>New <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Todo</span></>}
        >
          <TodoForm
            form={addForm}
            onChange={(e) => setAddForm((p) => ({ ...p, [e.target.name]: e.target.value }))}
            formError={addError}
          />
          <div className="flex gap-3 mt-7">
            <button onClick={closeAdd} className={btnGhost}>Cancel</button>
            <button id="submit-add-todo" onClick={handleAdd} className={btnPrimary}>Add Todo</button>
          </div>
        </TodoModal>
      )}

      {editId !== null && (
        <TodoModal
          onClose={closeEdit}
          title={<>Edit <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Todo</span></>}
        >
          <TodoForm
            form={editForm}
            onChange={(e) => setEditForm((p) => ({ ...p, [e.target.name]: e.target.value }))}
            formError={editError}
          />
          <div className="flex gap-3 mt-7">
            <button onClick={closeEdit} className={btnGhost}>Cancel</button>
            <button id="submit-edit-todo" onClick={handleEdit} className={btnPrimary}>Save Changes</button>
          </div>
        </TodoModal>
      )}
    </main>
  );
}