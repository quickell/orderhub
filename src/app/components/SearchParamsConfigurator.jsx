import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import languages, { DEFAULT_LANGUAGE } from 'misc/constants/languages';
import storage, { keys } from 'misc/storage';

const locationSearch = {
  lang: 'lang',
};

export const DEFAULT_LOCATION_SEARCH = {
  [locationSearch.lang]: DEFAULT_LANGUAGE,
};

function SearchParamsConfigurator() {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    let isSearchParamsUpdated = false;
    let langToUse = searchParams.get(locationSearch.lang);
    
    if (!langToUse || !Object.values(languages).includes(langToUse)) {
      const savedLang = storage.getItem(keys.LANGUAGE);
      if (savedLang && Object.values(languages).includes(savedLang)) {
        langToUse = savedLang;
      } else {
        langToUse = DEFAULT_LANGUAGE;
      }
      searchParams.set(locationSearch.lang, langToUse);
      isSearchParamsUpdated = true;
    } else {
      storage.setItem(keys.LANGUAGE, langToUse);
    }
    
    if (isSearchParamsUpdated) {
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);
}

export default SearchParamsConfigurator;
