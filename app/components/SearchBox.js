import React from 'react'

const SearchBox = ({ 
  searchValue, 
  suggestions, 
  showSuggestions, 
  isSearching,
  onInputChange,
  onSuggestionClick,
  onFocus,
  onBlur,
  style = {}
}) => {
  const defaultStyle = {
    position: 'absolute',
    top: '20px',
    right: '20px',
    zIndex: 1000,
    backgroundColor: 'white',
    color: '#1f2937',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '8px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    width: '350px',
    ...style
  }

  return (
    <div style={defaultStyle}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder="Start typing to search for a location..."
          value={searchValue}
          onChange={onInputChange}
          onFocus={onFocus}
          onBlur={onBlur}
          style={{
            width: '100%',
            padding: '12px 16px',
            paddingRight: isSearching ? '40px' : '16px',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            fontSize: '14px',
            outline: 'none',
            transition: 'border-color 0.2s',
            boxSizing: 'border-box'
          }}
        />
        
        {isSearching && (
          <div style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '16px',
            height: '16px',
            border: '2px solid #e2e8f0',
            borderTop: '2px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
        )}
        
        {showSuggestions && suggestions.length > 0 && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '0',
            right: '0',
            backgroundColor: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            marginTop: '4px',
            maxHeight: '200px',
            overflowY: 'auto',
            zIndex: 1001
          }}>
            {suggestions.map((suggestion, index) => (
              <div
                key={suggestion.place_id}
                onClick={() => onSuggestionClick(suggestion)}
                style={{
                  padding: '12px 16px',
                  cursor: 'pointer',
                  borderBottom: index < suggestions.length - 1 ? '1px solid #f1f5f9' : 'none',
                  fontSize: '14px',
                  transition: 'background-color 0.2s',
                  backgroundColor: index === 0 ? '#f8fafc' : 'white'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#f8fafc'
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = index === 0 ? '#f8fafc' : 'white'
                }}
              >
                <div style={{ fontWeight: '500', color: '#1f2937' }}>
                  {suggestion.structured_formatting?.main_text || suggestion.description}
                  {index === 0 && <span style={{ color: '#3b82f6', fontSize: '12px', marginLeft: '8px' }}>(Auto-selected)</span>}
                </div>
                {suggestion.structured_formatting?.secondary_text && (
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                    {suggestion.structured_formatting.secondary_text}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchBox