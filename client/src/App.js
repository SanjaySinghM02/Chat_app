import logo from './logo.svg';
import './App.css';
import { Outlet } from 'react-router-dom';
// import EmailChecker from './EmailChecker';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  return (
   <> 
      <Toaster/>
       <main >
        <Outlet/>
       </main>
   </>
  );
}
// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <EmailChecker />
//       </header>
//     </div>
//   );
// }

export default App;
