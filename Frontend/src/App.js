
import './App.css';
import {Route , BrowserRouter as Router, Routes} from 'react-router-dom';
import LandingPage from './pages/landing';
import Auth  from './pages/Auth';
import { AuthProvider } from './contex/AuthContext';
import VideoMeetComponent from './pages/Videomeet';
import HomeComponent from './pages/home';
import History from './pages/History';

function App() {
  return (
    
  <Router>

    <AuthProvider>
<Routes>
      <Route path= "/" element= { <LandingPage/>}/>

      <Route path='/Auth' element={<Auth/>}/>
 <Route path='/home's element={<HomeComponent />} />
 <Route path='/history'element={<History />}/>
      <Route path='/:url' element={<VideoMeetComponent/>}/>
    </Routes>
       </AuthProvider>
  </Router>
 
    
  );
}

export default App;
