import React, { useEffect } from 'react';
import { Headphones } from 'lucide-react';
import ReactDOMServer from 'react-dom/server';

const Favicon = () => {
  useEffect(() => {
    const favicon = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    if (favicon) {
      const svgString = encodeURIComponent(ReactDOMServer.renderToStaticMarkup(<Headphones />));
      favicon.href = `data:image/svg+xml,${svgString}`;
    }
  }, []);

  return null;
};

export default Favicon;