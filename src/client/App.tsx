import { lazy, Suspense } from 'react';
import { Route, Switch } from 'wouter';
import './styles/main.css';

const HomeRoute = lazy(() => import('~/client/routes/HomeRoute.tsx'));
const VoteRoute = lazy(() => import('~/client/routes/VoteRoute.tsx'));
const VotesListRoute = lazy(() => import('~/client/routes/VotesListRoute.tsx'));

export default function App() {
  return (
    <div className="App">
      <Suspense fallback="">
        <Switch>
          <Route path="/" component={HomeRoute} />
          <Route path="/vote" component={VoteRoute} />
          <Route path="/votes/list" component={VotesListRoute} />
          <Route path="*">
            <h1>404 Not Found</h1>
          </Route>
        </Switch>
      </Suspense>
    </div>
  );
}
