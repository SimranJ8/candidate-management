import { useNavigate } from 'react-router-dom';
import { Mail, GraduationCap } from 'lucide-react';
import StatusBadge from './StatusBadge';
import SkillTag from './SkillTag';

export default function ApplicantCard({ applicant }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/applicant/${applicant.id}`)}
      className="simple-card"
    >
      <div className="card-top">
        <img src={applicant.image} alt={applicant.name} className="avatar" />
        <div className="card-title">
          <div className="name">{applicant.name}</div>
          <div className="email"><Mail className="icon" /> {applicant.email}</div>
        </div>
        <StatusBadge status={applicant.status} />
      </div>

      <div className="university"><GraduationCap className="icon" /> {applicant.university}</div>

      <div className="skills">
        {applicant.skills.slice(0, 4).map((s) => (
          <SkillTag key={s} skill={s} />
        ))}
        {applicant.skills.length > 4 && <span className="more">+{applicant.skills.length - 4}</span>}
      </div>
    </div>
  );
}
