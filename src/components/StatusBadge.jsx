export default function StatusBadge({ status }) {
  const styles = {
    Selected:
      'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200 border border-emerald-200',
    Shortlisted:
      'bg-blue-50 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200 border border-blue-200',
    'Under Review':
      'bg-amber-50 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200 border border-amber-200',
    Rejected:
      'bg-red-50 text-red-800 dark:bg-red-900/60 dark:text-red-200 border border-red-200',
  };

  const dotStyles = {
    Selected: 'bg-emerald-600',
    Shortlisted: 'bg-blue-600',
    'Under Review': 'bg-amber-600',
    Rejected: 'bg-red-600',
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
        styles[status] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400 border border-gray-200'
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${dotStyles[status] || 'bg-gray-500'}`} />
      {status}
    </span>
  );
}
