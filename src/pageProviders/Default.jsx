import React from 'react';
import DefaultPage from 'pages/default';
import PageContainer from './components/PageContainer';

const Default = (props) => (
  <PageContainer>
    <DefaultPage {...props} />
  </PageContainer>
);

export default Default;
