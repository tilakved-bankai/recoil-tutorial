import { useEffect, useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { searchMenuAtom, sortTypeMenuAtom, sortDirectionMenuAtom, recipesAtom } from './recoil/atom';
import Menu from './components/Menu';
import RecipeGrid from './components/RecipeGrid';

const App = () => {
  const [recipes, setRecipes] = useRecoilState(recipesAtom);
  const [loading, setLoading] = useState(true);

  // Recoil Values from your Menu
  const search = useRecoilValue(searchMenuAtom);
  const sortType = useRecoilValue(sortTypeMenuAtom);
  const sortDir = useRecoilValue(sortDirectionMenuAtom);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Build URL based on search or default
      let url = search 
        ? `https://dummyjson.com/recipes/search?q=${search}`
        : `https://dummyjson.com/recipes`;

      // Add Sorting
      const sep = url.includes('?') ? '&' : '?';
      url += `${sep}sortBy=${sortType}&order=${sortDir}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        setRecipes(data.recipes || []);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    const debounceId = setTimeout(fetchData, 300);
    return () => clearTimeout(debounceId);
  }, [search, sortType, sortDir]);

  return (
    <div style={{ padding: '20px' }}>
      <Menu />
      
      {loading ? (
        <h2 style={{ textAlign: 'center' }}>Loading...</h2>
      ) : (
        <RecipeGrid recipes={recipes} />
      )}
    </div>
  );
};

export default App;