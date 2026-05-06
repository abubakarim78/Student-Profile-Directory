import { useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import ProfileList from './components/ProfileList';


const initialStudents = [
  {
    id: 1,
    name: 'Ama',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Amina',
    track: 'Frontend Development',
    bio: 'Learning React and building interfaces. Passionate about creating accessible web experiences.',
    skillLevel: 'Beginner',
    isActive: true,
  },
  {
    id: 2,
    name: 'Kwame',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Kofi',
    track: 'Backend Development',
    bio: 'Working with APIs and databases. Focused on Node.js and PostgreSQL.',
    skillLevel: 'Intermediate',
    isActive: false,
  },
  {
    id: 3,
    name: 'Yuki',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Yuki',
    track: 'Full Stack Development',
    bio: 'Bridging frontend and backend. Experienced with the MERN stack and cloud deployments.',
    skillLevel: 'Advanced',
    isActive: true,
  },
  {
    id: 4,
    name: 'John',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sofia',
    track: 'UI/UX Design',
    bio: 'Designing intuitive interfaces and prototyping in Figma. Transitioning into frontend code.',
    skillLevel: 'Intermediate',
    isActive: true,
  },
  {
    id: 5,
    name: 'Tray',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Davi',
    track: 'Data Science',
    bio: 'Analyzing datasets with Python and building dashboards. Exploring machine learning fundamentals.',
    skillLevel: 'Beginner',
    isActive: false,
  },
  {
    id: 6,
    name: 'David',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Leila',
    track: 'Mobile Development',
    bio: 'Building cross-platform apps with React Native. Shipped two apps to the Play Store.',
    skillLevel: 'Advanced',
    isActive: true,
  },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  function toggleActive(id) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id ? { ...student, isActive: !student.isActive } : student
      )
    );
  }

  const activeCount = students.filter((s) => s.isActive).length;

  return (
    <div className="app">
      <Header />
      <main className="main">
        <ProfileList students={students} onToggle={toggleActive} />
      </main>
      <Footer totalStudents={students.length} activeCount={activeCount} />
    </div>
  );
}

export default App;
