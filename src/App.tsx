import { ApolloProvider } from '@apollo/client';
import './App.css';
import PostList from './components/PostList';
import { client } from './apollo/client';

function App() {
  return (
    <div className="App">
      <ApolloProvider client={client}>
        <PostList />
      </ApolloProvider>
    </div>
  );
}

export default App;
