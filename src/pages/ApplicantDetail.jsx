import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Phone, GraduationCap, MapPin, Calendar, Briefcase, Droplets, User } from 'lucide-react';
import { getApplicantById } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import SkillTag from '../components/SkillTag';

export default function ApplicantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const data = await getApplicantById(id);
        setApplicant(data);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    };
    fetch();
  }, [id]);

  if (loading) return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="h-8 w-32 rounded skeleton" />
      <div className="rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 p-8">
        <div className="flex items-center gap-4 mb-6"><div className="w-20 h-20 rounded-full skeleton" /><div className="space-y-2"><div className="h-6 w-48 rounded skeleton" /><div className="h-4 w-32 rounded skeleton" /></div></div>
        <div className="grid grid-cols-2 gap-4">{Array.from({length:6}).map((_,i)=><div key={i} className="h-12 rounded-xl skeleton" />)}</div>
      </div>
    </div>
  );

  if (error) return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-400 hover:text-dark-900 dark:hover:text-dark-200 mb-4"><ArrowLeft className="w-4 h-4" />Back</button>
      <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-6 text-center"><p className="text-red-700 dark:text-red-400">{error}</p></div>
    </div>
  );

  if (!applicant) return null;

  const info = [
    { icon: Mail, label: 'Email', value: applicant.email },
    { icon: Phone, label: 'Phone', value: applicant.phone },
    { icon: GraduationCap, label: 'University', value: applicant.university },
    { icon: MapPin, label: 'Location', value: applicant.address },
    { icon: Calendar, label: 'Birth Date', value: applicant.birthDate },
    { icon: User, label: 'Gender', value: applicant.gender },
    { icon: Briefcase, label: 'Company', value: applicant.company || 'N/A' },
    { icon: Droplets, label: 'Blood Group', value: applicant.bloodGroup || 'N/A' },
  ];

  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.4}} className="max-w-3xl mx-auto">
      <button id="back-to-list" onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-400 hover:text-dark-900 dark:hover:text-dark-200 mb-6 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />Back to Applicants
      </button>
      <div className="rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 overflow-hidden">
        <div className="h-32 gradient-bg relative">
          <div className="absolute -bottom-12 left-8">
            <img src={applicant.image} alt={applicant.name} className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white dark:ring-dark-800 shadow-lg" />
          </div>
        </div>
        <div className="pt-16 pb-8 px-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6">
            <div><h1 className="text-2xl font-bold text-dark-900 dark:text-dark-100">{applicant.name}</h1><p className="text-sm text-dark-500 dark:text-dark-400 mt-0.5">{applicant.department||'Applicant'} • Age {applicant.age}</p></div>
            <StatusBadge status={applicant.status} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {info.map(({icon:Icon,label,value})=>(
              <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-dark-50 dark:bg-dark-700/50">
                <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-primary-600 dark:text-primary-400" /></div>
                <div className="min-w-0"><p className="text-[11px] uppercase tracking-wide text-dark-400 dark:text-dark-500 font-medium">{label}</p><p className="text-sm font-medium text-dark-900 dark:text-dark-100 truncate">{value||'N/A'}</p></div>
              </div>
            ))}
          </div>
          <div><h3 className="text-sm font-semibold text-dark-900 dark:text-dark-100 mb-3">Skills</h3><div className="flex flex-wrap gap-2">{applicant.skills.map(s=><SkillTag key={s} skill={s} />)}</div></div>
        </div>
      </div>
    </motion.div>
  );
}
