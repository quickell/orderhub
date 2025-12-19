import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import useTheme from 'misc/hooks/useTheme';
import Button from 'components/Button';
import Dialog from 'components/Dialog';
import IconButton from 'components/IconButton';
import IconVisibilityOff from 'components/icons/VisibilityOff';
import IconVisibilityOn from 'components/icons/VisibilityOn';
import md5 from 'md5';
import React, { useCallback, useEffect, useState } from 'react';
import TextField from 'components/TextField';
import Typography from 'components/Typography';
import SignUpForm from '../components/SignUpForm';
import * as errorCodes from '../constants/errorCodes';

const getClasses = createUseStyles((theme) => ({
  buttons: {
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'center',
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
    width: '300px',
  },
}));

const isEmail = (text) => {
  const re = /\S+@\S+\.\S+/;
  return re.test(text.toLowerCase());
};

function Login({
  errors, // [{ code: <string>, description: <string> }]
  isAutoSignInAfterSignUp = true,
  isFailedSignIn,
  isFailedSignUp,
  isFetchingSignIn,
  isFetchingSignUp,
  onSignIn,
  onSignUp,
}) {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const [state, setState] = useState({
    emailOrLogin: '',
    externalErrors: [],
    password: '',
    isShowPassword: false,
    isSignUpDialogOpened: false,
    signUpEmail: '',
    signUpFirstName: '',
    signUpLastName: '',
    signUpLogin: '',
    signUpPassword: '',
    signUpPasswordConfirm: '',
    signUpValidationErrors: [],
  });

  const onCancelSignUp = useCallback(() => setState(prevState => ({
    ...prevState,
    externalErrors: [],
    signUpEmail: '',
    signUpFirstName: '',
    signUpLastName: '',
    signUpLogin: '',
    signUpPassword: '',
    signUpPasswordConfirm: '',
    signUpValidationErrors: [],
    isSignUpDialogOpened: false,
  })), []);

  const handleSignUp = (signUpData) => {
    onSignUp({
      ...signUpData,
      password: md5(signUpData.password),
    });
  };

  useEffect(() => {
    const errorCodeValues = Object.values(errorCodes);
    const messages = errors.map(error => errorCodeValues.includes(error.code)
      ? formatMessage({ id: `error.${error.code}` })
      : error.description);
    setState((prevState) => ({
      ...prevState,
      externalErrors: messages,
    }));
  }, [errors, formatMessage]);

  useEffect(() => {
    if (state.isSignUpDialogOpened && !isFetchingSignUp && !isFailedSignUp) {
      if (isAutoSignInAfterSignUp) {
        onSignIn({
          login: state.signUpLogin,
          password: md5(state.signUpPassword),
        });
      }
      onCancelSignUp();
    }
  }, [isFetchingSignUp, isFailedSignUp, state.isSignUpDialogOpened, state.signUpLogin, state.signUpPassword, isAutoSignInAfterSignUp, onSignIn, onCancelSignUp]);

  return (
    <div className={classes.container}>
      <div className={classes.content}>
        <TextField
          label={formatMessage({ id: 'field.loginOrEmail' })}
          onChange={({ target }) => setState({
            ...state,
            emailOrLogin: target.value,
          })}
          value={state.emailOrLogin}
        />
        <TextField
          AdornmentEnd={(
            <IconButton
              colorVariant="secondary"
              onPress={() => setState({
                ...state,
                isShowPassword: true,
              })}
              onRelease={() => setState({
                ...state,
                isShowPassword: false,
              })}
            >
              {state.isShowPassword
                ? <IconVisibilityOn size={24} />
                : <IconVisibilityOff size={24} />
              }
            </IconButton>
          )}
          label={formatMessage({ id: 'field.password' })}
          inputType={state.isShowPassword ? 'text' : 'password'}
          onChange={({ target }) => setState({
            ...state,
            password: target.value,
          })}
          value={state.password}
        />
        {isFailedSignIn && state.externalErrors.map(errorMessage => (
          <Typography color="error">
            {errorMessage}
          </Typography>
        ))}
        <div className={classes.buttons}>
          <Button
            colorVariant="secondary"
            onClick={() => setState({
              ...state,
              isSignUpDialogOpened: true,
            })}
            variant="secondary"
          >
            <Typography>
              {formatMessage({ id: 'signUp' })}
            </Typography>
          </Button>
          <Button
            disabled={!state.emailOrLogin || !state.password}
            isLoading={isFetchingSignIn}
            onClick={() => {
              const withEmail = isEmail(state.emailOrLogin);
              onSignIn({
                email: withEmail ? state.emailOrLogin : null,
                login: withEmail ? null : state.emailOrLogin,
                password: md5(state.password)
              });
            }}
            variant="primary"
          >
            <Typography color="inherit">
              <strong>
                {formatMessage({ id: 'signIn' })}
              </strong>
            </Typography>
          </Button>
        </div>
      </div>
      <Dialog
        maxWidth="sm"
        open={state.isSignUpDialogOpened}
      >
        <SignUpForm
          isFailedSignUp={isFailedSignUp}
          isFetchingSignUp={isFetchingSignUp}
          externalErrors={state.externalErrors}
          state={state}
          onCancel={onCancelSignUp}
          onSignUp={handleSignUp}
          setState={setState}
        />
      </Dialog>
    </div>
  );
}

export default Login;
