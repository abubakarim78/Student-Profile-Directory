import { BookOpen, Power } from 'lucide-react';

function ProfileCard({ student, onToggle }) {
  const { id, name, avatar, track, bio, skillLevel, isActive } = student;

  const skillClass = skillLevel.toLowerCase();

  return (
    <div className={`profile-card ${isActive ? 'active' : 'inactive'}`}>
      <div className="card-top">
        <div className="card-identity">
          <div className={`avatar ${isActive ? 'active' : 'inactive'}`}>
            {avatar ? (
              <img src={avatar} alt={`${name}'s avatar`} className="avatar-img" />
            ) : (
              name.charAt(0)
            )}
          </div>
          <div>
            <p className="card-name">{name}</p>
            <p className="card-track">
              {/* <BookOpen className="card-track-icon" /> */}
              {track}
            </p>
          </div>
        </div>
        <span className={`skill-badge ${skillClass}`}>{skillLevel}</span>
      </div>

      <p className="card-bio">{bio}</p>

      <div className="card-bottom">
        {isActive ? (
          <p className="status">
            <span className="status-dot active" />
            <span className="status-text active">Active</span>
          </p>
        ) : (
          <p className="status">
            <span className="status-dot inactive" />
            <span className="status-text inactive">Inactive</span>
          </p>
        )}

        <button
          className={`toggle-btn ${isActive ? 'deactivate' : 'activate'}`}
          onClick={() => onToggle(id)}
        >
          <Power className="toggle-btn-icon" />
          {isActive ? 'Deactivate' : 'Activate'}
        </button>
      </div>
    </div>
  );
}

export default ProfileCard;
