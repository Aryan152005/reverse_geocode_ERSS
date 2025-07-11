import React from 'react'
import AudioControls from './AudioControls'

const TranscriptPanel = ({ 
  transcriptText, 
  isExtracting, 
  extractionStatus,
  onTranscriptChange,
  onExtractLocation,
  isInSidebar = false
}) => {
  const sidebarStyles = {
    position: 'relative',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '10px',
    width: '100%',
    border: '1px solid rgba(226, 232, 240, 0.8)',
    flexShrink: 0 
  }

  const originalStyles = {
    position: 'absolute',
    top: '20px',
    left: '20px',
    zIndex: 1000,
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
    padding: '24px',
    width: '450px',
    maxHeight: '400px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  }

  return (
    <div style={isInSidebar ? sidebarStyles : originalStyles}>
      <h3 style={{
        margin: '0 0 16px 0',
        fontSize: '18px',
        fontWeight: '600',
        color: '#1f2937'
      }}>
        Call Recording Transcript
      </h3>
      
      <AudioControls 
        onTranscriptUpdate={(text) => {
          onTranscriptChange({ target: { value: text } })
        }}
        onDirectExtraction={onExtractLocation} // Pass the extraction function directly
      />
      
      <textarea
        value={transcriptText}
        onChange={onTranscriptChange}
        placeholder="Paste your call recording transcript here, record using the button above, or upload an audio file..."
        style={{
          width: '100%',
          height: isInSidebar ? '100px' : '150px',
          padding: '12px',
          border: '1px solid #e2e8f0',
          color: '#1f2937',
          borderRadius: '8px',
          fontSize: '14px',
          resize: isInSidebar ? 'none' : 'vertical',
          outline: 'none',
          fontFamily: 'inherit',
          transition: 'border-color 0.2s',
          boxSizing: 'border-box'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#3b82f6'
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#e2e8f0'
        }}
      />
      
      {/* Show processing status */}
      {(isExtracting || extractionStatus) && (
        <div style={{
          marginTop: '12px',
          padding: '8px 12px',
          backgroundColor: isExtracting ? '#fef3c7' : 
                         extractionStatus.includes('Error') ? '#fef2f2' : '#f0f9ff',
          color: isExtracting ? '#d97706' :
                 extractionStatus.includes('Error') ? '#dc2626' : '#0369a1',
          borderRadius: '6px',
          fontSize: '13px',
          border: `1px solid ${isExtracting ? '#fed7aa' :
                             extractionStatus.includes('Error') ? '#fecaca' : '#bae6fd'}`,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {isExtracting && (
            <div style={{
              width: '14px',
              height: '14px',
              border: '2px solid transparent',
              borderTop: '2px solid currentColor',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
          )}
          {isExtracting ? 'Auto-extracting location...' : extractionStatus}
        </div>
      )}
    </div>
  )
}

export default TranscriptPanel