import NextErrorComponent from 'next/error';

const CustomErrorComponent = ({ statusCode, hasGetInitialPropsError = false }) => {
  return (
    <>
      <style jsx global>{`
        html,
        body {
          padding: 0;
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto,
            Oxygen, Ubuntu, Cantarell, Open Sans, Helvetica Neue, sans-serif;
        }

        * {
          box-sizing: border-box;
        }
      `}</style>
      <NextErrorComponent statusCode={statusCode} />
    </>
  );
};

CustomErrorComponent.getInitialProps = async ({ res, err }) => {
  let statusCode = undefined;
  const hasGetInitialPropsError = !!err;

  if (res) {
    statusCode = res.statusCode;
  } else if (err) {
    statusCode = err.statusCode;
  }

  return {
    statusCode,
    hasGetInitialPropsError,
  };
};

export default CustomErrorComponent;