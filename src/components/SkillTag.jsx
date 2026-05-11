export default function SkillTag({ skill }) {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-medium bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 border border-primary-200 dark:border-primary-800/50 transition-colors">
      {skill}
    </span>
  );
}
