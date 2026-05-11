import { createContext, useContext, useReducer, useCallback } from 'react';
import { getApplicants, searchApplicants, addApplicant as addApplicantAPI } from '../services/api';

const ApplicantContext = createContext();

const initialState = {
  applicants: [],
  allApplicants: [],
  loading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'All',
  currentPage: 1,
  totalPages: 1,
  total: 0,
};

function applicantReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_APPLICANTS':
      return {
        ...state,
        loading: false,
        applicants: action.payload.applicants,
        allApplicants: action.payload.applicants,
        total: action.payload.total,
        totalPages: action.payload.totalPages,
        currentPage: action.payload.page,
      };
    case 'SET_SEARCH_RESULTS':
      return {
        ...state,
        loading: false,
        applicants: action.payload.applicants,
        total: action.payload.total,
        totalPages: 1,
        currentPage: 1,
      };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_STATUS_FILTER':
      return { ...state, statusFilter: action.payload };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'ADD_APPLICANT':
      return {
        ...state,
        applicants: [action.payload, ...state.applicants],
        allApplicants: [action.payload, ...state.allApplicants],
        total: state.total + 1,
      };
    case 'FILTER_BY_STATUS': {
      const filtered =
        action.payload === 'All'
          ? state.allApplicants
          : state.allApplicants.filter((a) => a.status === action.payload);
      return { ...state, applicants: filtered };
    }
    default:
      return state;
  }
}

export function ApplicantProvider({ children }) {
  const [state, dispatch] = useReducer(applicantReducer, initialState);

  const fetchApplicants = useCallback(async (page = 1) => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const data = await getApplicants(page);
      dispatch({ type: 'SET_APPLICANTS', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }, []);

  const search = useCallback(async (query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    if (!query.trim()) {
      fetchApplicants(state.currentPage);
      return;
    }
    dispatch({ type: 'SET_LOADING' });
    try {
      const data = await searchApplicants(query);
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }, [fetchApplicants, state.currentPage]);

  const filterByStatus = useCallback((status) => {
    dispatch({ type: 'SET_STATUS_FILTER', payload: status });
    dispatch({ type: 'FILTER_BY_STATUS', payload: status });
  }, []);

  const addApplicant = useCallback(async (data) => {
    const newApplicant = await addApplicantAPI(data);
    dispatch({ type: 'ADD_APPLICANT', payload: newApplicant });
    return newApplicant;
  }, []);

  const setPage = useCallback((page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  }, []);

  return (
    <ApplicantContext.Provider
      value={{
        ...state,
        fetchApplicants,
        search,
        filterByStatus,
        addApplicant,
        setPage,
      }}
    >
      {children}
    </ApplicantContext.Provider>
  );
}

export const useApplicants = () => {
  const context = useContext(ApplicantContext);
  if (!context) throw new Error('useApplicants must be used within ApplicantProvider');
  return context;
};
