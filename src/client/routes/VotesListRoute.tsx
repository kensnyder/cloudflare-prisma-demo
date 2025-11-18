import { Link } from 'wouter';
import useFetch from '~/client/hooks/useFetch/useFetch.ts';
import { SITE_NAME } from '~/config.ts';

type VoteData = {
  votes: Array<{
    id: number;
    uuid: string;
    question: string;
    answer: string;
    createdAt: string;
  }>;
};

export default function VotesList() {
  const { data, isPending } = useFetch<VoteData>({
    url: '/api/votes/list',
  });
  return (
    <div className="VotesListRoute">
      <title>{`View Votes :: ${SITE_NAME}`}</title>
      <main>
        <h1>All votes</h1>
        <p>
          <Link to="/vote">Cast a vote &raquo;</Link>
        </p>
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>Answer</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {isPending && (
              <tr>
                <td colSpan={3}>Loading votes...</td>
              </tr>
            )}
            {data?.votes.map((vote) => (
              <tr key={vote.id}>
                <td>{vote.question}</td>
                <td>{vote.answer}</td>
                <td>{vote.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}
