// Credits to react-use-custom-hooks
import { useEffect, useReducer } from 'react';

const initialState = {
  loading: true,
  data: null,
  error: null,
};

/**
 * @param {any} state 
 * @param {{ type: 'loading' | 'data' | 'error', data: any }} action 
 * @returns 
 */
function reducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, loading: action.data };
    case 'data':
      return { ...state, data: action.data };
    case 'error':
      return { ...state, error: action.data };
    default:
      throw new Error();
  }
}

/**
 * @param {Function | undefined} fn 
 * @param {any[]} params 
 */
function callFunction(fn, params) {
  if (fn && typeof fn === 'function') {
    fn(...params);
  }
}

/**
 * @param {Function} fn - async function to be called
 * @param {Object} [options] - options for the hook
 * @param {Function} options.successCallback - callback to be called when promise resolves
 * @param {Function} options.errorCallback - callback to be called when promise rejects
 * @param {any[]} deps array of dependencies
 * @returns {any[]} - [data, loading, error, execute] - loading, data and error properties of the operation & a function to execute the operation again forcefully without any dependance change.
 */
export function useAsync(
  fn,
  options,
  deps = []
) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { loading, data, error } = state;

  const { successCallback, errorCallback } = options || {};
  const dependencyList = Array.isArray(deps) ? deps : [];

  /**
   * @param {boolean} didCancel 
   */
  const execute = async (didCancel) => {
    try {
      if (!loading) dispatch({ type: 'loading', data: true });

      const response = await fn();

      if (!didCancel) {
        dispatch({ type: 'data', data: response });
        dispatch({ type: 'error', data: null });
        callFunction(successCallback, [response]);
      }
    } catch (err) {
      if (!didCancel) {
        dispatch({ type: 'error', data: err });
        callFunction(errorCallback, [err]);
      }
    } finally {
      if (!didCancel) {
        dispatch({ type: 'loading', data: false });
      }
    }
  };

  useEffect(() => {
    let didCancel = false;

    execute(didCancel);

    return () => {
      didCancel = true;
    };
  }, dependencyList);

  return [data, loading, error, execute];
}