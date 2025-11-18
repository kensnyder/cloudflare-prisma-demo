import { useLocation } from 'wouter';
import { SITE_NAME } from '~/config.ts';

export default function VoteRoute() {
  const [, navigate] = useLocation();
  return (
    <div className="VoteRoute">
      <title>{`Vote :: ${SITE_NAME}`}</title>
      <main>
        <h1>Vote here</h1>
        <form
          onSubmit={async (evt) => {
            evt.preventDefault();
            const input = new FormData(evt.currentTarget);
            const resp = await fetch('/api/vote', {
              method: 'POST',
              body: JSON.stringify({
                question: input.get('question'),
                answer: input.get('answer'),
              }),
            });
            if (!resp.ok) {
              alert('Vote failed');
              return;
            }
            console.log('new vote data', await resp.json());
            navigate('/votes/list');
          }}
        >
          <div>
            <label htmlFor="question">Question</label>
            <input
              type="text"
              id="question"
              name="question"
              defaultValue="Favorite Pizza Flavor"
            />
          </div>
          <div>
            <label htmlFor="answer">Your Answer</label>
            <input type="text" id="answer" name="answer" defaultValue="" />
          </div>
          <button type="submit">Submit</button>
        </form>
      </main>
    </div>
  );
}
