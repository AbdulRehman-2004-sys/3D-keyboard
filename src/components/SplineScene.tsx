// SplineScene.tsx
'use client'
import { useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';

export default function SplineScene() {
  const [sceneUrl, setSceneUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkSplineScene = async () => {
      const url = 'https://prod.spline.design/U51U5jQGGkQXzvlq/scene.splinecode';

      try {
        const res = await fetch(url);

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        // Just setting the URL directly — no need to parse the binary
        setSceneUrl(url);
      } catch (err) {
        console.error('Failed to fetch Spline scene:', err);
        setError('Failed to load 3D scene.');
      }
    };

    checkSplineScene();
  }, []);

  return (
    <main style={{ width: '100vw', height: '100vh' }}>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {sceneUrl && (
        <Spline scene={sceneUrl} />
      )}
    </main>
  );
}




// import Spline from '@splinetool/react-spline/next';
// import { useEffect, useState } from 'react';

// export default function SplineScene() {

//   const [data, setData] = useState("");
//   useEffect(() => {
//     const res = await fetch("https://prod.spline.design/U51U5jQGGkQXzvlq/scene.splinecode")
//     try {
//       const result = res.json();
//       setData(result)
//     } catch (error) {
//       console.log(error)
//     }
//   },[])

//   return (
//     <main>
//       <Spline
//         scene={data}
//       />
//     </main>
//   );
// }
