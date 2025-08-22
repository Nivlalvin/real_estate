// src/components/Documents/DocumentList.jsx
import React, { useState } from "react";
import { PaperClipIcon, TrashIcon, UploadIcon } from "@heroicons/react/24/outline";
import documentService from "../../services/documentService";

const DocumentList = ({ documents, propertyId, refreshDocuments }) => {
  const [uploadingDoc, setUploadingDoc] = useState(null);

  const handleFileChange = (e) => setUploadingDoc(e.target.files[0]);

  const handleUploadVersion = async (docId) => {
    if (!uploadingDoc) return alert("Select a file first.");

    const formData = new FormData();
    formData.append("file", uploadingDoc);
    formData.append("property", propertyId);
    formData.append("previous_version_id", docId);

    try {
      await documentService.uploadDocument(formData);
      setUploadingDoc(null);
      refreshDocuments();
      alert("New version uploaded successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to upload new version.");
    }
  };

  const handleDeleteDocument = async (docId) => {
    if (window.confirm("Are you sure you want to delete this document?")) {
      try {
        await documentService.deleteDocument(docId);
        refreshDocuments();
      } catch (error) {
        console.error(error);
        alert("Failed to delete document.");
      }
    }
  };

  return (
    <div className="space-y-4">
      {documents.length > 0 ? (
        documents.map((doc) => (
          <div key={doc.id} className="flex flex-col md:flex-row items-start md:items-center justify-between bg-gray-100 dark:bg-gray-700 rounded-md p-3 space-y-2 md:space-y-0 md:space-x-3">
            
            <div className="flex flex-col md:flex-row md:items-center md:space-x-3">
              <PaperClipIcon className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <a href={doc.file} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline dark:text-blue-400">
                {doc.file_name}
              </a>
              {doc.version && <span className="text-sm text-gray-500 dark:text-gray-400">Version: {doc.version}</span>}
              {doc.previous_versions?.length > 0 && (
                <span className="text-xs text-gray-400 dark:text-gray-300 ml-2">
                  ({doc.previous_versions.length} previous version(s))
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <input type="file" onChange={handleFileChange} className="text-sm text-gray-500 dark:text-gray-400" />
              <button
                onClick={() => handleUploadVersion(doc.id)}
                disabled={!uploadingDoc}
                className="px-2 py-1 text-sm bg-green-500 text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Upload New Version
              </button>
              <button
                onClick={() => handleDeleteDocument(doc.id)}
                className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500 dark:text-gray-400">No documents uploaded yet.</p>
      )}
    </div>
  );
};

export default DocumentList;
