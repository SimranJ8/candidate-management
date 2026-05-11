import { useEffect } from 'react';
import { useApplicants } from '../context/ApplicantContext';
import { Users, UserCheck, Clock, XCircle } from 'lucide-react';
import ApplicantCard from '../components/ApplicantCard';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';

const statCards = [
  { label: 'Total Applicants', icon: Users, color: 'from-primary-500 to-primary-600', key: 'total' },
  { label: 'Selected', icon: UserCheck, color: 'from-emerald-500 to-emerald-600', key: 'selected' },
  { label: 'Under Review', icon: Clock, color: 'from-amber-500 to-amber-600', key: 'review' },
  { label: 'Rejected', icon: XCircle, color: 'from-red-500 to-red-600', key: 'rejected' },
];

export default function ApplicantList() {
  const {
    applicants,
    loading,
    error,
    searchQuery,
    statusFilter,
    currentPage,
    totalPages,
    total,
    fetchApplicants,
    search,
    filterByStatus,
    setPage,
  } = useApplicants();

  useEffect(() => {
    fetchApplicants(currentPage);
  }, [currentPage, fetchApplicants]);

  const handlePageChange = (page) => {
    setPage(page);
    fetchApplicants(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getStatCount = (key) => {
    switch (key) {
      case 'total':
        return total;
      case 'selected':
        return applicants.filter((a) => a.status === 'Selected').length;
      case 'review':
        return applicants.filter((a) => a.status === 'Under Review').length;
      case 'rejected':
        return applicants.filter((a) => a.status === 'Rejected').length;
      default:
        return 0;
    }
  };

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, icon: Icon, color, key }) => (
          <div
            key={key}
            className="relative overflow-hidden card p-4 sm:p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wide">
                  {label}
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-dark-900 dark:text-dark-100 mt-1">
                  {getStatCount(key)}
                </p>
              </div>
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
            {/* Decorative circle */}
            <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-gradient-to-br ${color} opacity-5`} />
          </div>
        ))}
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <SearchBar onSearch={search} value={searchQuery} />
        <FilterDropdown value={statusFilter} onChange={filterByStatus} />
        <div className="ml-auto text-sm text-dark-500 dark:text-dark-400">
          Showing <span className="font-semibold text-dark-900 dark:text-dark-100">{applicants.length}</span> of{' '}
          <span className="font-semibold text-dark-900 dark:text-dark-100">{total}</span>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 text-red-700 dark:text-red-400 text-sm">
          <strong>Error:</strong> {error}. Please try again.
        </div>
      )}

      {/* Loading */}
      {loading && <Loader count={6} />}

      {/* Applicant Grid */}
      {!loading && !error && (
        <>
          {applicants.length === 0 ? (
            <div className="text-center py-16">
              <Users className="w-16 h-16 text-dark-300 dark:text-dark-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-1">
                No applicants found
              </h3>
              <p className="text-sm text-dark-500 dark:text-dark-400">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {applicants.map((applicant, i) => (
                <ApplicantCard key={applicant.id} applicant={applicant} index={i} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!searchQuery && statusFilter === 'All' && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}
