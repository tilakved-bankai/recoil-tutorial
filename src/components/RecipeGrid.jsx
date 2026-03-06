import React from 'react';

const RecipeGrid = ({ recipes }) => {
  if (recipes.length === 0) return <p style={{ textAlign: 'center' }}>No recipes found.</p>;

  return (
    <div style={{ 
      display: 'flex', 
      flexWrap: 'wrap', 
      gap: '25px', 
      justifyContent: 'center' 
    }}>
      {recipes.map((recipe) => (
        <div 
          key={recipe.id} 
          style={{ 
            width: '300px', 
            border: '1px solid #eee', 
            borderRadius: '15px', 
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#fff'
          }}
        >
          {/* Image Section */}
          <img 
            src={recipe.image} 
            alt={recipe.name} 
            style={{ width: '100%', height: '180px', objectFit: 'cover' }} 
          />
          
          {/* Content Section */}
          <div style={{ padding: '15px', flexGrow: 1 }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem' }}>{recipe.name}</h3>
            <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '10px' }}>
              {recipe.cuisine} • {recipe.difficulty}
            </p>
            
            <div style={{ fontWeight: 'bold', color: '#f39c12', marginBottom: '10px' }}>
              ⭐ {recipe.rating} <span style={{ color: '#ccc', fontWeight: 'normal' }}>({recipe.reviewCount})</span>
            </div>

            <ul style={{ fontSize: '0.8rem', color: '#555', paddingLeft: '18px' }}>
              {recipe.ingredients.slice(0, 3).map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
          </div>

          {/* Footer Section */}
          <div style={{ 
            padding: '10px 15px', 
            borderTop: '1px solid #f9f9f9', 
            fontSize: '0.75rem', 
            display: 'flex', 
            justifyContent: 'space-between',
            backgroundColor: '#fafafa'
          }}>
            <span>⏱️ {recipe.cookTimeMinutes} min</span>
            <span>🔥 {recipe.caloriesPerServing} cal</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecipeGrid;