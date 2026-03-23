import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '../utils/api';
import { PlusCircle, IndianRupee, Tag, Calendar, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const schema = z.object({
  title: z.string().min(2, 'Description must be at least 2 characters'),
  amount: z.number({ invalid_type_error: 'Enter a valid amount' }).positive('Amount must be greater than ₹0'),
  category: z.string().min(1, 'Please select a category'),
  date: z.string().refine(val => new Date(val) <= new Date(), 'Date cannot be in the future'),
});

const categories = ['Travel', 'Meals', 'Supplies', 'Software', 'Other'];

const Field = ({ label, error, children }) => (
  <div>
    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(148,163,184,0.8)', marginBottom: 6, letterSpacing: '0.02em' }}>{label}</label>
    {children}
    {error && (
      <p style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: '#f87171', marginTop: 5 }}>
        <AlertCircle size={11} /> {error}
      </p>
    )}
  </div>
);

export default function ExpenseForm({ onExpenseAdded }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { date: new Date().toISOString().split('T')[0] }
  });
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);

  const onSubmit = async (data) => {
    try {
      const response = await api.post('/api/expenses', data);
      onExpenseAdded(response.data);
      reset({ date: new Date().toISOString().split('T')[0] });
      setApiError('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to submit expense');
    }
  };

  return (
    <div className="card-dark h-full" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <PlusCircle size={18} color="#818cf8" />
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'white' }}>Submit New Expense</h3>
          <p style={{ margin: '2px 0 0', fontSize: 12, color: 'rgba(100,116,139,0.8)' }}>Fill in the details to raise a reimbursement claim</p>
        </div>
      </div>

      {/* Alerts */}
      {apiError && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', padding: '10px 14px', borderRadius: 10, marginBottom: 16, fontSize: 13 }}>
          <AlertCircle size={14} /> {apiError}
        </div>
      )}
      {success && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', color: '#34d399', padding: '10px 14px', borderRadius: 10, marginBottom: 16, fontSize: 13 }}>
          <CheckCircle size={14} /> Expense submitted successfully! Awaiting manager approval.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0 }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Description / Title" error={errors.title?.message}>
            <div style={{ position: 'relative' }}>
              <FileText size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(100,116,139,0.6)', pointerEvents: 'none' }} />
              <input {...register('title')} placeholder="e.g. Flight to Bangalore" className="input-dark" style={{ paddingLeft: 36, borderColor: errors.title ? 'rgba(239,68,68,0.4)' : undefined }} />
            </div>
          </Field>

          <Field label="Amount (₹)" error={errors.amount?.message}>
            <div style={{ position: 'relative' }}>
              <IndianRupee size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(100,116,139,0.6)', pointerEvents: 'none' }} />
              <input type="number" step="1" min="1" {...register('amount', { valueAsNumber: true })} placeholder="0" className="input-dark" style={{ paddingLeft: 36, borderColor: errors.amount ? 'rgba(239,68,68,0.4)' : undefined }} />
            </div>
          </Field>

          <Field label="Category" error={errors.category?.message}>
            <div style={{ position: 'relative' }}>
              <Tag size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(100,116,139,0.6)', pointerEvents: 'none' }} />
              <select {...register('category')} className="input-dark" style={{ paddingLeft: 36, borderColor: errors.category ? 'rgba(239,68,68,0.4)' : undefined }}>
                <option value="" style={{ background: '#0f172a' }}>Select category</option>
                {categories.map(c => <option key={c} value={c} style={{ background: '#0f172a' }}>{c}</option>)}
              </select>
            </div>
          </Field>

          <Field label="Expense Date" error={errors.date?.message}>
            <div style={{ position: 'relative' }}>
              <Calendar size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(100,116,139,0.6)', pointerEvents: 'none' }} />
              <input type="date" {...register('date')} className="input-dark" style={{ paddingLeft: 36, borderColor: errors.date ? 'rgba(239,68,68,0.4)' : undefined }} />
            </div>
          </Field>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? (
              <><svg style={{ width: 15, height: 15, animation: 'spin 1s linear infinite' }} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Submitting...</>
            ) : (
              <><PlusCircle size={15} /> Submit Expense</>
            )}
          </button>
        </div>
      </form>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
