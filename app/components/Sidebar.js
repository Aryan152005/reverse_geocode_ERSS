import React from 'react'
import TranscriptPanel from './TranscriptPanel'
import ExtractedDataPanel from './ExtractedDataPanel'

const Sidebar = ({ 
  transcriptText,
  isExtracting,
  extractionStatus,
  onTranscriptChange,
  onExtractLocation,
  extractedData,
  onCloseExtractedData
}) => {
  return (
    <div style={{
      position: 'fixed',
      left: 0,
      top: 0,
      width: '400px',
      height: '100vh',
      backgroundColor: 'rgba(248, 250, 252, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRight: '1px solid rgba(226, 232, 240, 0.8)',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      padding: '10px',
      overflow: 'hidden', 
      zIndex: 1000,
      boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)'
    }}>

      <div style={{
        flex: '0 0 auto', // Don't grow/shrink, keep natural size
        minHeight: 'fit-content'
      }}>
        <TranscriptPanel
          transcriptText={transcriptText}
          isExtracting={isExtracting}
          extractionStatus={extractionStatus}
          onTranscriptChange={onTranscriptChange}
          onExtractLocation={onExtractLocation}
          isInSidebar={true}
        />
      </div>

      {extractedData && (
        <div style={{
          flex: '1 1 0', // Take remaining space and allow shrinking
          minHeight: 0, // Allow flex item to shrink below content size
          display: 'flex',
          flexDirection: 'column'
        }}>
          <ExtractedDataPanel
            data={extractedData} 
            onClose={onCloseExtractedData}
            isInSidebar={true}
          />
        </div>
      )}
    </div>
  )
}

export default Sidebar