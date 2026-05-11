import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, AlertCircle, Plus, X } from 'lucide-react';
import { useApplicants } from '../context/ApplicantContext';
import Toast from '../components/Toast';

const STATUSES = ['Under Review', 'Shortlisted', 'Selected', 'Rejected'];

const initialForm = { firstName: '', lastName: '', email: '', phone: '', college: '', skills: [], status: 'Under Review' };
const initialErrors = {};

function validate(form) {
  const e = {};
  if (!form.firstName.trim() || form.firstName.trim().length < 2) e.firstName = 'First name required (min 2 chars)';
  if (!form.lastName.trim() || form.lastName.trim().length < 2) e.lastName = 'Last name required (min 2 chars)';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email.trim() || !emailRegex.test(form.email)) e.email = 'Valid email required';
  const phoneRegex = /^[\d\s\-+()]{7,15}$/;
  if (!form.phone.trim() || !phoneRegex.test(form.phone)) e.phone = 'Valid phone required (7-15 digits)';
  if (!form.college.trim()) e.college = 'College/University required';
  if (!form.skills.length) e.skills = 'At least 1 skill required';
  if (!form.status) e.status = 'Status required';
  return e;
}

export default function AddApplicant() {
  const navigate = useNavigate();
  const { addApplicant } = useApplicants();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [skillInput, setSkillInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => { const n = { ...p }; delete n[field]; return n; });
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) {
      setForm((p) => ({ ...p, skills: [...p.skills, s] }));
      if (errors.skills) setErrors((p) => { const n = { ...p }; delete n.skills; return n; });
    }
    setSkillInput('');
  };

  const removeSkill = (skill) => setForm((p) => ({ ...p, skills: p.skills.filter((s) => s !== skill) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(form);
    if (Object.keys(v).length) { setErrors(v); return; }
    setSubmitting(true);
    try {
      await addApplicant(form);
      setToast({ message: 'Applicant added successfully!', type: 'success' });
      setForm(initialForm);
      setErrors(initialErrors);
      setTimeout(() => navigate('/'), 2000);
    } catch {
      setToast({ message: 'Failed to add applicant. Try again.', type: 'error' });
    } finally { setSubmitting(false); }
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-100 placeholder:text-dark-400 dark:placeholder:text-dark-500 focus:outline-none focus:ring-2 transition-all duration-200 ${
      errors[field] ? 'border-red-400 dark:border-red-600 focus:ring-red-500/40' : 'border-dark-200 dark:border-dark-700 focus:ring-primary-500/40 focus:border-primary-500'
    }`;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="max-w-2xl mx-auto">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 overflow-hidden">
        <div className="px-6 sm:px-8 py-6 border-b border-dark-200 dark:border-dark-700">
          <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100">Add New Applicant</h2>
          <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">Fill in the details to register a new candidate.</p>
        </div>
        <form onSubmit={handleSubmit} className="px-6 sm:px-8 py-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">First Name *</label>
              <input id="input-firstName" value={form.firstName} onChange={(e) => handleChange('firstName', e.target.value)} placeholder="John" className={inputClass('firstName')} />
              {errors.firstName && <p className="flex items-center gap-1 mt-1 text-xs text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" />{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Last Name *</label>
              <input id="input-lastName" value={form.lastName} onChange={(e) => handleChange('lastName', e.target.value)} placeholder="Doe" className={inputClass('lastName')} />
              {errors.lastName && <p className="flex items-center gap-1 mt-1 text-xs text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" />{errors.lastName}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Email *</label>
            <input id="input-email" type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="john@example.com" className={inputClass('email')} />
            {errors.email && <p className="flex items-center gap-1 mt-1 text-xs text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" />{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Phone *</label>
            <input id="input-phone" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} placeholder="+1 234 567 8900" className={inputClass('phone')} />
            {errors.phone && <p className="flex items-center gap-1 mt-1 text-xs text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" />{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">College / University *</label>
            <input id="input-college" value={form.college} onChange={(e) => handleChange('college', e.target.value)} placeholder="MIT" className={inputClass('college')} />
            {errors.college && <p className="flex items-center gap-1 mt-1 text-xs text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" />{errors.college}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Skills *</label>
            <div className="flex gap-2">
              <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); }}} placeholder="Type a skill and press Enter" className={inputClass('skills')} />
              <button type="button" onClick={addSkill} className="px-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white transition-colors flex-shrink-0"><Plus className="w-5 h-5" /></button>
            </div>
            {errors.skills && <p className="flex items-center gap-1 mt-1 text-xs text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" />{errors.skills}</p>}
            {form.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.skills.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 border border-primary-200 dark:border-primary-800/50">
                    {s}<button type="button" onClick={() => removeSkill(s)} className="hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Status *</label>
            <select id="input-status" value={form.status} onChange={(e) => handleChange('status', e.target.value)} className={inputClass('status')}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.status && <p className="flex items-center gap-1 mt-1 text-xs text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" />{errors.status}</p>}
          </div>
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={() => navigate('/')} className="px-6 py-2.5 rounded-xl border border-dark-200 dark:border-dark-700 text-sm font-medium text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-700 transition-colors">Cancel</button>
            <button id="submit-applicant" type="submit" disabled={submitting} className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-primary-500/25 transition-all">
              {submitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send className="w-4 h-4" />}
              {submitting ? 'Submitting...' : 'Add Applicant'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
