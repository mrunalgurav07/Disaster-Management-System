
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginForm from './components/LoginForm/LoginForm';
import Dashboard from './components/Dashboard/Dashboard.js';
import Form1 from './components/Forms/Form1.js';
import Form2 from './components/Forms/Form2.js';
import Form3 from './components/Forms/Form3.js';
import Form4 from './components/Forms/Form4.js';
import Form5 from './components/Forms/Form5.js';
import Form6 from './components/Forms/Form6.js';
import Form7 from './components/Forms/Form7.js';

function App() {
  return (
    <div className='App'>
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/form1" element={<Form1/>} />
        <Route path='/form2' element={<Form2/>} />
        <Route path='/form3' element={<Form3/>} />
        <Route path='/form4' element={<Form4/>} />
        <Route path='/form5' element={<Form5/>} />
        <Route path='/form6' element={<Form6/>} />
        <Route path='/form7' element={<Form7/>} />
      </Routes>
    </Router>
    </div>
  );
}

export default App;
