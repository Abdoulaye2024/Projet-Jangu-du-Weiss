// import React, { useState, useEffect } from 'react';
// // @ts-ignore: module has no declaration file, provide implicit any for now
// import { courseService } from '../../api/services';
// import VideoPlayer from '../../components/VideoPlayer';

// // Définition du type Course
// interface Course {
//   id: number | string;
//   title: string;
//   description?: string;
//   video_url?: string;
// }

// export default function MesCours() {
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async () => {
//     try {
//       const response = await courseService.getAll();
//       // Ici on suppose que response.data est un tableau de Course
//       setCourses(response.data);
//     } catch (error) {
//       console.error('Erreur chargement cours:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">Mes Cours en Vidéo</h1>
      
//       {selectedCourse ? (
//         <div>
//           <button 
//             onClick={() => setSelectedCourse(null)}
//             className="mb-4 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
//           >
//             ← Retour aux cours
//           </button>
          
//           <div className="bg-white p-6 rounded-lg shadow-md">
//             <h2 className="text-2xl font-bold mb-4">{selectedCourse.title}</h2>
//             <VideoPlayer videoUrl={selectedCourse.video_url || ''} />
//             <div className="mt-4">
//               <h3 className="text-lg font-semibold mb-2">Description</h3>
//               <p className="text-gray-700">{selectedCourse.description}</p>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {courses.map(course => (
//             <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
//               <div className="p-4">
//                 <h3 className="text-xl font-bold mb-2">{course.title}</h3>
//                 <p className="text-gray-600 mb-4">{course.description}</p>
//                 <button
//                   onClick={() => setSelectedCourse(course)}
//                   className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
//                 >
//                   Regarder la Vidéo
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/user/MesCours.tsx
import React, { useState, useEffect } from 'react';
import { courseService } from '../../api/axiosConfig';
import { Course } from '../../types';

const MesCours: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async (): Promise<void> => {
    try {
      const response = await courseService.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error('Erreur chargement cours:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <h1 className="h2 mb-4">Mes Cours</h1>
          
          <div className="row">
            {courses.map((course) => (
              <div key={course.id} className="col-md-6 col-lg-4 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">{course.titre}</h5>
                    <p className="card-text">{course.description}</p>
                    <div className="mt-auto">
                      <button className="btn btn-primary me-2">Voir le cours</button>
                      <button className="btn btn-outline-secondary">Quiz</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MesCours;