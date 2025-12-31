import Sidebar from '../components/Layout/Sidebar';
import VotingPanel from '../components/Voter/VotingPanel';
import Footer from '../components/Layout/Footer';

const VoterDashboardPage = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="md:ml-64 flex-1">
        <div className="min-h-screen flex flex-col">
          <main className="flex-1 p-6">
            <VotingPanel />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default VoterDashboardPage;