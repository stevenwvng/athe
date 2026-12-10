import React from "react";
import { useParams } from "react-router-dom";
import EditionView from "../components/editions/EditionView";
import { editions } from "../data/editions";
import NotFoundPage from "./NotFoundPage";

const ArchiveEditionPage: React.FC = () => {
  const { editionId } = useParams();
  const edition = editions.find((id) => id === editionId);

  return edition ? <EditionView edition={edition} /> : <NotFoundPage />;
};

export default ArchiveEditionPage;
