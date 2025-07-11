import React, { useState } from 'react'

const ExtractedDataPanel = ({ data, onClose, isInSidebar = false }) => {
  const [isMinimized, setIsMinimized] = useState(false)
  
  if (!data) return null

  const formatValue = (value) => {
    return value === 'not specified' || !value ? 'Not specified' : value
  }

  const getEventTypeColor = (eventType) => {
    switch (eventType?.toUpperCase()) {
      case 'THEFT & BURGLARY':
        return '#dc2626'
      case 'ACCIDENT':
        return '#ea580c'
      case 'MEDICAL EMERGENCY':
        return '#7c2d12'
      case 'FIRE':
        return '#991b1b'
      default:
        return '#1f2937'
    }
  }

  const priorityFields = [
    { key: 'event_type', label: 'Event Type'},
    { key: 'event_sub_type', label: 'Sub Type'},
    { key: 'incident_location', label: 'Location'},
    { key: 'area', label: 'Area'},
    { key: 'specified_matter', label: 'Details'},
    { key: 'identification', label: 'Person(s)'},
    { key: 'state_of_victim', label: 'Victim State'},
    { key: 'object_involved', label: 'Object'},
    { key: 'mode_of_threat', label: 'Threat Mode'},
  ]

  const sidebarStyles = {
    position: 'relative',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    width: '100%',
    height: '100%', // Take full height of parent
    border: '1px solid rgba(226, 232, 240, 0.8)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    display: 'flex',
    flexDirection: 'column'
  }

  const originalStyles = {
    position: 'absolute',
    bottom: '20px',
    right: '20px',
    zIndex: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '12px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    width: isMinimized ? '250px' : '380px',
    maxHeight: isMinimized ? 'auto' : '60vh',
    overflowY: isMinimized ? 'visible' : 'auto',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    transition: 'all 0.3s ease-in-out'
  }

  return (
    <div style={isInSidebar ? sidebarStyles : originalStyles}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: isMinimized && !isInSidebar ? '0' : '8px',
        paddingBottom: isMinimized && !isInSidebar ? '0' : '8px',
        borderBottom: isMinimized && !isInSidebar ? 'none' : '1px solid rgba(0, 0, 0, 0.1)',
        transition: 'all 0.3s ease-in-out',
        flexShrink: 0 // Prevent header from shrinking
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '16px',
          fontWeight: '600',
          color: '#1f2937',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          Incident Analysis
        </h3>
        
        {!isInSidebar && (
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            style={{
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: '6px',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              color: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
              fontSize: '14px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = 'rgba(59, 130, 246, 0.2)'
              e.target.style.transform = 'scale(1.05)'
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'rgba(59, 130, 246, 0.1)'
              e.target.style.transform = 'scale(1)'
            }}
            title={isMinimized ? 'Expand panel' : 'Minimize panel'}
          >
            <span style={{
              transform: isMinimized ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
              display: 'inline-block'
            }}>
              ▼
            </span>
          </button>
        )}

        {isInSidebar && (
          <button
            onClick={onClose}
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '6px',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
              fontSize: '14px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = 'rgba(239, 68, 68, 0.2)'
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'
            }}
            title="Close panel"
          >
            ✕
          </button>
        )}
      </div>

      {(!isMinimized || isInSidebar) && (
        <div style={{
          opacity: isMinimized && !isInSidebar ? 0 : 1,
          transition: 'opacity 0.3s ease-in-out',
          flex: '1 1 0', // Take remaining space in sidebar
          minHeight: 0, // Allow shrinking
          display: 'flex',
          flexDirection: 'column'
        }}>
         
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '4px',
            overflowY: 'auto', // Make this scrollable
            flex: '1 1 0', // Take remaining space
            minHeight: 0, // Allow shrinking
            paddingRight: '8px', // Space for scrollbar
            marginRight: '-8px' // Negative margin to align content
          }}>
            {priorityFields.map(({ key, label, icon }) => {
              const value = data[key]
              if (!value || value === 'not specified') return null

              return (
                <div key={key} style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.6)',
                  borderRadius: '8px',
                  padding: '5px 12px',
                  border: '1px solid rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.2s ease',
                  flexShrink: 0 // Don't shrink individual items
                }}>
                  <div style={{
                    fontSize: '11px',
                    fontWeight: '500',
                    color: '#6b7280',
                    marginBottom: '4px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <span>{icon}</span>
                    {label}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    color: '#1f2937',
                    fontWeight: '500',
                    lineHeight: '1.4'
                  }}>
                    {formatValue(value)}
                  </div>
                </div>
              )
            })}
          </div>

          {data.processing_time && (
            <div style={{
              marginTop: '12px',
              padding: '8px 12px',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              borderRadius: '6px',
              fontSize: '11px',
              color: '#3b82f6',
              textAlign: 'center',
              flexShrink: 0 // Don't shrink the processing time
            }}>
              Processed in {data.processing_time.toFixed(2)}s
            </div>
          )}
        </div>
      )}

      {isMinimized && !isInSidebar && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginTop: '8px'
        }}>
          {data.event_type && data.event_type !== 'not specified' && (
            <div style={{
              backgroundColor: getEventTypeColor(data.event_type),
              color: 'white',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '10px',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              {data.event_type}
            </div>
          )}
          <div style={{
            fontSize: '12px',
            color: '#6b7280',
            flex: 1
          }}>
            {data.incident_location || data.area || 'Incident detected'}
          </div>
        </div>
      )}
    </div>
  )
}

export default ExtractedDataPanel