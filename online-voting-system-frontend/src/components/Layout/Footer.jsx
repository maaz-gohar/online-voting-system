const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center">
              <div className="h-6 w-6 bg-primary-600 rounded-lg"></div>
              <span className="ml-2 text-lg font-bold text-gray-900">VoteSys</span>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Secure Online Voting System
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-600">
              &copy; {new Date().getFullYear()} Online Voting System. All rights reserved.
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Made with ❤️ for transparent elections
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;