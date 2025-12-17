import './App.css';
import { Provider } from '@/components/ui/provider';
import { Card } from '@/components/Card/index.tsx';
import { Login } from './services/Login';


function App() {
  return (
    <Provider>
      <Card onEnter={Login} />
    </Provider>
  )};

export default App
