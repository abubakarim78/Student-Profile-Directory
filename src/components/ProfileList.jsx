import ProfileCard from './ProfileCard';

function ProfileList({ students, onToggle }) {
  return (
    <div className="profile-list">
      {students.map((student) => (
        <ProfileCard key={student.id} student={student} onToggle={onToggle} />
      ))}
    </div>
  );
}

export default ProfileList;
