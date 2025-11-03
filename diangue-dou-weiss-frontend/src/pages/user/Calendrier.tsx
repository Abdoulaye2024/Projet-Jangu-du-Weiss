// src/pages/user/Calendrier.tsx
import React, { useState } from 'react';

interface Activity {
  date: string;
  title: string;
  type: 'cours' | 'quiz';
}

export default function Calendrier() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  // Activités simulées (à remplacer par vos données réelles)
  const activities: Activity[] = [
    { date: '2024-01-15', title: 'Cours Alphabétisation', type: 'cours' },
    { date: '2024-01-16', title: 'Quiz Évaluation', type: 'quiz' },
    { date: '2024-01-18', title: 'Nouveau Cours Disponible', type: 'cours' },
  ];

  const getActivitiesForDate = (date: Date): Activity[] => {
    return activities.filter(
      activity => activity.date === date.toISOString().split('T')[0]
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Calendrier des Activités</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <button className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">
            ← Mois Précédent
          </button>
          <h2 className="text-xl font-bold">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h2>
          <button className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">
            Mois Suivant →
          </button>
        </div>

        {/* Vue simplifiée du calendrier */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
            <div key={day} className="text-center font-semibold py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Exemple d'activités aujourd'hui */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">Activités Aujourd'hui</h3>
          <div className="space-y-3">
            {getActivitiesForDate(new Date()).map((activity, index) => (
              <div key={index} className="flex items-center p-3 bg-blue-50 rounded-lg">
                <div
                  className={`w-3 h-3 rounded-full mr-3 ${
                    activity.type === 'cours' ? 'bg-blue-500' : 'bg-green-500'
                  }`}
                ></div>
                <span>{activity.title}</span>
              </div>
            ))}
            {getActivitiesForDate(new Date()).length === 0 && (
              <p className="text-gray-500">Aucune activité prévue aujourd'hui</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
