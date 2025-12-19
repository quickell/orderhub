import React, { useMemo, useRef, useState } from 'react';
import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import Button from 'components/Button';
import Hover from 'components/Hover';
import IconButton from 'components/IconButton';
import IconGlobus from 'components/icons/Globus';
import IconSun from 'components/icons/Sun';
import IconMoon from 'components/icons/Moon';
import Link from 'components/Link';
import Logo from 'components/Logo';
import Typography from 'components/Typography';
import useCurrentPage from 'misc/hooks/useCurrentPage';
import useIsMobile from 'misc/hooks/useIsMobile';
import useLocationSearch from 'misc/hooks/useLocationSearch';
import useTheme from 'misc/hooks/useTheme';
import { themeNames } from 'misc/providers/ThemeProvider/ThemeProvider';
import * as pages from 'constants/pages';
import pagesURLs from 'constants/pagesURLs';
import LeftNavBar from './LeftNavBar';
import { interfaceLagsTranslateShort, interfaceLagsTranslate, rightPanelItemTypes } from './HeaderConstants';
import { LanguageMenu, UserMenu } from './HeaderMenus';
// i hate imports now


const getClasses = createUseStyles((theme) => ({
  container: {
    color: theme.header.color.text.primary,
    background: theme.header.color.background,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    height: `${theme.header.height}px`,
    zIndex: 1300,
  },
  content: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    padding: `${theme.spacing(1)}px ${theme.spacing(2)}px`,
    width: '100%',
  },
  hover: {
    padding: `${theme.spacing(0.5)}px ${theme.spacing(1)}px`,
  },
  selectedLang: {
    display: 'flex',
    width: 'fit-content',
  },
  toolBarContainerLeft: {
    alignItems: 'center',
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
  },
  toolBarContainerRight: {
    alignItems: 'center',
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'flex-end',
  },
  userNameMobile: {
    maxWidth: '110px',
  },
}));

function Header({
  onLogout,
}) {
  const { theme, themeName, changeTheme } = useTheme();
  const { formatMessage } = useIntl();
  const classes = getClasses({ theme });
  const currentPage = useCurrentPage();
  const isMobile = useIsMobile();
  const langsMenuRef = useRef(null);
  const locationSearch = useLocationSearch();
  const user = useSelector(({ user: reducerUser }) => reducerUser);
  const userMenuRef = useRef(null);

  const [state, setState] = useState({
    isLangsMenuOpened: false,
    isUserMenuOpened: false,
  });

  const userName = user.firstName || user.login;

  const actualOrderedRightPanelItemTypes = useMemo(() => {
    const result = [];
    if (user.isAuthorized) {
      result.push(rightPanelItemTypes.USER_NAME);
    } else if (
      !user.isFetchingUser
      && currentPage !== pages.login
    ) {
      result.push(rightPanelItemTypes.LOGIN);
    }
    result.push(rightPanelItemTypes.LANGUAGE);
    return result.reduce((acc, item, index) => {
      if (index > 0) {
        acc.push(rightPanelItemTypes.SEPARATOR);
      }
      acc.push(item);
      return acc;
    }, []);
  }, [user, currentPage]);

  const toggleTheme = () => {
    const newTheme = themeName === themeNames.dark ? themeNames.default : themeNames.dark;
    changeTheme(newTheme);
  };

  return (
    <div className={classes.container}>
      <div className={classes.content}>
        <div className={classes.toolBarContainerLeft}>
          <LeftNavBar />
          <Link
            to={{
              pathname: `${pagesURLs[pages.defaultPage]}`,
            }}
          >
            <Hover
              light
              selected={currentPage === pages.defaultPage}
            >
              <div className={classes.hover}>
                <Logo compact={isMobile} />
              </div>
            </Hover>
          </Link>
        </div>
        <div className={classes.toolBarContainerRight}>
          {actualOrderedRightPanelItemTypes.map((itemType, index) => (
            <React.Fragment key={index}>
              {itemType === rightPanelItemTypes.USER_NAME && (
                <div ref={userMenuRef}>
                  <Hover
                    light
                    onClick={() => setState({
                      ...state,
                      isUserMenuOpened: true,
                    })}
                    selected={state.isUserMenuOpened}
                  >
                    <div className={classes.hover}>
                      <div
                        className={isMobile ? classes.userNameMobile : ''}
                      >
                        <Typography
                          style={{
                            color: theme.header.color.text.primary,
                          }}
                          color="paper"
                          noWrap
                          variant="subtitle"
                        >
                          {!isMobile
                            ? (
                              <strong>
                                {userName}
                              </strong>
                            )
                            : userName
                          }
                        </Typography>
                      </div>
                    </div>
                  </Hover>
                </div>
              )}
              {itemType === rightPanelItemTypes.LOGIN && (
                <Link
                  to={{
                    pathname: `${pagesURLs[pages.login]}`,
                  }}
                >
                  <Button
                    colorVariant="header"
                    variant="text"
                  >
                    <Typography
                      color="inherit"
                      variant="subtitle"
                    >
                      <strong>
                        {formatMessage({ id: 'signIn' })}
                      </strong>
                    </Typography>
                  </Button>
                </Link>
              )}
              {itemType === rightPanelItemTypes.LANGUAGE && (
                <>
                  <div className={classes.selectedLang}>
                    <Typography
                      style={{
                        color: theme.header.color.text.primary,
                        fontWeight: 500,
                      }}
                      color="paper"
                      noWrap
                    >
                      {(isMobile
                        ? interfaceLagsTranslateShort
                        : interfaceLagsTranslate
                      )[locationSearch.lang]}
                    </Typography>
                  </div>
                  <div ref={langsMenuRef}>
                    <IconButton
                      colorVariant="header"
                      onClick={() => setState({
                        ...state,
                        isLangsMenuOpened: true,
                      })}
                    >
                      <IconGlobus
                        color="header"
                        size={32}
                      />
                    </IconButton>
                  </div>
                  <IconButton
                    colorVariant="header"
                    onClick={toggleTheme}
                    title={themeName === themeNames.dark ? 'Switch to light theme' : 'Switch to dark theme'}
                  >
                    {themeName === themeNames.dark ? (
                      <IconSun
                        color="header"
                        size={32}
                      />
                    ) : (
                      <IconMoon
                        color="header"
                        size={32}
                      />
                    )}
                  </IconButton>
                </>
              )}
              {itemType === rightPanelItemTypes.SEPARATOR && (
                <Typography
                  style={{
                    color: theme.header.color.text.primary,
                  }}
                  color="paper"
                  variant="subtitle"
                >
                  <strong>
                    |
                  </strong>
                </Typography>
              )}
            </React.Fragment>
          ))}
        </div>
        <LanguageMenu
          anchorEl={langsMenuRef.current}
          open={state.isLangsMenuOpened}
          onClose={() => setState({
            ...state,
            isLangsMenuOpened: false,
          })}
        />
        <UserMenu
          anchorEl={userMenuRef.current}
          open={state.isUserMenuOpened}
          onClose={() => setState({
            ...state,
            isUserMenuOpened: false,
          })}
          onLogout={onLogout}
        />
      </div>
    </div>
  );
}

export default Header;
