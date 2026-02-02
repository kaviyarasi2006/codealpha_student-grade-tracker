
import React, { useState } from 'react';
import { Student } from '../types';

interface GradeFormProps {
  onAdd: (student: Omit<Student, 'id'>) => void;
}

const GradeForm: React.FC<GradeFormProps> = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    subject: 'Mathematics',
    score: '',
  });

  const subjects = ['Mathematics', 'Science', 'English', 'History', 'Art', 'Computer Science'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.score) return;

    onAdd({
      name: formData.name,
      subject: formData.subject,
      score: parseFloat(formData.score),
    });

    setFormData({ name: '', subject: 'Mathematics', score: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Add Student Record</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Student Name</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
          <select
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          >
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Score (0-100)</label>
          <div className="flex gap-2">
            <input
              type="number"
              required
              min="0"
              max="100"
              placeholder="85"
              value={formData.score}
              onChange={(e) => setFormData({ ...formData, score: e.target.value })}
              className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-200"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default GradeForm;
