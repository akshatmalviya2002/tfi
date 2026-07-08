import { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { INITIAL_FORM_DATA, STEPS } from '../data/constants';

const AppContext = createContext(null);

const STORAGE_KEY = 'tfi-application-progress';

const initialState = {
  currentStep: 0,
  formData: { ...INITIAL_FORM_DATA },
  isSubmitting: false,
  isSubmitted: false,
  referenceNumber: null,
  errors: {},
  touched: {},
  isApplicationStarted: false,
  isOnFellowshipPage: false,
};

function loadSavedState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...initialState,
        ...parsed,
        isSubmitting: false,
        isSubmitted: false,
      };
    }
  } catch (e) {
    // ignore
  }
  return null;
}

function appReducer(state, action) {
  switch (action.type) {
    case 'START_APPLICATION':
      return { ...state, isApplicationStarted: true };

    case 'GO_TO_FELLOWSHIP':
      return { ...state, isOnFellowshipPage: true };

    case 'GO_TO_HOME':
      return { ...state, isOnFellowshipPage: false };

    case 'CLOSE_APPLICATION':
      return { ...state, isApplicationStarted: false, currentStep: 0 };

    case 'SET_STEP':
      return { ...state, currentStep: action.payload };

    case 'NEXT_STEP':
      if (state.currentStep < STEPS.length - 1) {
        return { ...state, currentStep: state.currentStep + 1 };
      }
      return state;

    case 'PREV_STEP':
      if (state.currentStep > 0) {
        return { ...state, currentStep: state.currentStep - 1 };
      }
      return state;

    case 'UPDATE_FIELD': {
      const { section, field, value } = action.payload;
      const newFormData = { ...state.formData };

      if (section === 'eligibility') {
        newFormData.eligibility = {
          ...newFormData.eligibility,
          [field]: value,
        };
      } else if (section === 'documents') {
        newFormData.documents = {
          ...newFormData.documents,
          [field]: value,
        };
      } else if (section === 'education') {
        newFormData.education = value;
      } else if (section === 'experiences') {
        newFormData.experiences = value;
      } else if (section === 'preferences') {
        newFormData[field] = value;
      } else {
        newFormData[field] = value;
      }

      return { ...state, formData: newFormData };
    }

    case 'SET_TOUCHED': {
      const { field, isTouched } = action.payload;
      return {
        ...state,
        touched: { ...state.touched, [field]: isTouched },
      };
    }

    case 'SET_ERRORS':
      return { ...state, errors: action.payload };

    case 'CLEAR_ERROR':
      return {
        ...state,
        errors: { ...state.errors, [action.payload]: undefined },
      };

    case 'SUBMIT_START':
      return { ...state, isSubmitting: true };

    case 'SUBMIT_SUCCESS':
      return {
        ...state,
        isSubmitting: false,
        isSubmitted: true,
        referenceNumber: action.payload,
      };

    case 'SUBMIT_ERROR':
      return { ...state, isSubmitting: false, errors: action.payload };

    case 'RESET':
      return { ...initialState };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const saved = loadSavedState();
  const [state, dispatch] = useReducer(appReducer, saved || initialState);

  // Autosave to localStorage
  useEffect(() => {
    const dataToSave = {
      currentStep: state.currentStep,
      formData: state.formData,
      isApplicationStarted: state.isApplicationStarted,
      touched: state.touched,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [state.currentStep, state.formData, state.isApplicationStarted, state.touched]);

  const startApplication = useCallback(() => {
    dispatch({ type: 'START_APPLICATION' });
  }, []);

  const goToFellowship = useCallback(() => {
    dispatch({ type: 'GO_TO_FELLOWSHIP' });
  }, []);

  const goToHome = useCallback(() => {
    dispatch({ type: 'GO_TO_HOME' });
  }, []);

  const goToStep = useCallback((step) => {
    dispatch({ type: 'SET_STEP', payload: step });
  }, []);

  const nextStep = useCallback(() => {
    dispatch({ type: 'NEXT_STEP' });
  }, []);

  const prevStep = useCallback(() => {
    dispatch({ type: 'PREV_STEP' });
  }, []);

  const updateField = useCallback((section, field, value) => {
    dispatch({ type: 'UPDATE_FIELD', payload: { section, field, value } });
  }, []);

  const setTouched = useCallback((field, isTouched = true) => {
    dispatch({ type: 'SET_TOUCHED', payload: { field, isTouched } });
  }, []);

  const setErrors = useCallback((errors) => {
    dispatch({ type: 'SET_ERRORS', payload: errors });
  }, []);

  const clearError = useCallback((field) => {
    dispatch({ type: 'CLEAR_ERROR', payload: field });
  }, []);

  const submitApplication = useCallback(async () => {
    dispatch({ type: 'SUBMIT_START' });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const refNum = `TFI-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;
      dispatch({ type: 'SUBMIT_SUCCESS', payload: refNum });
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      dispatch({ type: 'SUBMIT_ERROR', payload: { submit: 'Failed to submit application. Please try again.' } });
    }
  }, []);

  const resetApplication = useCallback(() => {
    dispatch({ type: 'RESET' });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const closeApplication = useCallback(() => {
    dispatch({ type: 'CLOSE_APPLICATION' });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = {
    state,
    startApplication,
    goToFellowship,
    goToHome,
    closeApplication,
    goToStep,
    nextStep,
    prevStep,
    updateField,
    setTouched,
    setErrors,
    clearError,
    submitApplication,
    resetApplication,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}