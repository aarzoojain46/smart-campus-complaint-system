import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../services/api';

// Runs `request` and tracks loading and error state.
// It runs again whenever `key` changes, or when reload() is called.
export default function useFetch(request, key = '') {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false; // prevents an old response overwriting a newer one
    setState((old) => ({ ...old, loading: true, error: '' }));
    request()
      .then((data) => !ignore && setState({ data, error: '', loading: false }))
      .catch((error) => !ignore && setState({ data: null, error: getErrorMessage(error), loading: false }));
    return () => {
      ignore = true;
    };
  }, [key, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}
