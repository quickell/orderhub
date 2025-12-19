import { useIntl } from 'react-intl';
import Menu from 'components/Menu';
import MenuItem from 'components/MenuItem';
import Typography from 'components/Typography';
import useChangePage from 'misc/hooks/useChangePage';
import useLocationSearch from 'misc/hooks/useLocationSearch';
import storage, { keys } from 'misc/storage';
import { interfaceLagsTranslate, orderedInterfaceLangs } from './HeaderConstants';

export const LanguageMenu = ({ anchorEl, open, onClose }) => {
  const changePage = useChangePage();
  const locationSearch = useLocationSearch();

  return (
    <Menu
      anchorEl={anchorEl}
      colorVariant="header"
      open={open}
      onClose={onClose}
    >
      {orderedInterfaceLangs.map(lang => (
        <MenuItem
          key={lang}
          onClick={() => {
            storage.setItem(keys.LANGUAGE, lang);
            changePage({
              locationSearch: {
                ...locationSearch,
                lang,
              },
              replace: true,
            });
            onClose();
          }}
          selected={locationSearch.lang === lang}
        >
          <Typography>
            {interfaceLagsTranslate[lang]}
          </Typography>
        </MenuItem>
      ))}
    </Menu>
  );
};

export const UserMenu = ({ anchorEl, open, onClose, onLogout }) => {
  const { formatMessage } = useIntl();

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
    >
      <MenuItem
        onClick={() => {
          onClose();
          onLogout();
        }}
      >
        <Typography>
          {formatMessage({ id: 'signOut' })}
        </Typography>
      </MenuItem>
    </Menu>
  );
};

