import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MetaSinkContext } from "../lib/metaSink";
import { applyPageMeta } from "../lib/pageMeta";

const PageMeta = ({ title, description }) => {
  const { pathname } = useLocation();
  const sink = useContext(MetaSinkContext);
  if (sink) Object.assign(sink, { title, description });

  useEffect(() => {
    applyPageMeta({ title, description, pathname });
  }, [title, description, pathname]);

  return null;
};

export default PageMeta;
