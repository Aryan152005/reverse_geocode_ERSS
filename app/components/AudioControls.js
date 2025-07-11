import React, { useState, useRef } from 'react'

const AudioControls = ({ onTranscriptUpdate, onDirectExtraction }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [recordingStatus, setRecordingStatus] = useState('')
  const [audioBlob, setAudioBlob] = useState(null)
  
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const fileInputRef = useRef(null)

  const getSupportedMimeType = () => {
    const types = [
      'audio/webm',
      'audio/webm;codecs=opus',
      'audio/ogg;codecs=opus',
      'audio/mp4',
      'audio/mpeg'
    ]
    
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type
      }
    }
    
    return ''
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true
        } 
      })
      
      const mimeType = getSupportedMimeType()
      console.log('Using MIME type:', mimeType || 'default')
      
      const options = mimeType ? { mimeType } : {}
      mediaRecorderRef.current = new MediaRecorder(stream, options)
      
      audioChunksRef.current = []
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { 
          type: mediaRecorderRef.current.mimeType || 'audio/webm'
        })
        setAudioBlob(audioBlob)
        transcribeAudio(audioBlob)
        
        stream.getTracks().forEach(track => track.stop())
      }
      
      mediaRecorderRef.current.start()
      setIsRecording(true)
      setRecordingStatus('Recording... Click stop when finished')
      
    } catch (error) {
      console.error('Error starting recording:', error)
      setRecordingStatus('Error: Could not access microphone')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setRecordingStatus('Processing recording...')
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const allowedTypes = ['wav', 'mp3', 'ogg', 'webm', 'm4a', 'aac']
      const fileExtension = file.name.toLowerCase().split('.').pop()
      
      if (!allowedTypes.includes(fileExtension)) {
        setRecordingStatus('Error: Please upload an audio file (WAV, MP3, OGG, WebM, M4A, AAC)')
        return
      }
      
      if (file.size > 25 * 1024 * 1024) {
        setRecordingStatus('Error: File size too large. Maximum 25MB allowed.')
        return
      }
      
      setRecordingStatus(`Uploading ${file.name}...`)
      transcribeUploadedFile(file)
    }
  }

  const transcribeUploadedFile = async (file) => {
    setIsTranscribing(true)
    setIsUploading(true)
    setRecordingStatus('Uploading and transcribing audio file...')
    
    try {
      const formData = new FormData()
      formData.append('audio', file)
      
      const response = await fetch('http://localhost:5002/transcribe-audio', {
        method: 'POST',
        body: formData
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.success && data.transcript) {
        // Update the transcript first
        onTranscriptUpdate(data.transcript)
        setRecordingStatus(`Transcription completed! Auto-extracting location...`)
        
        // Directly extract location using the transcript text
        if (onDirectExtraction) {
          onDirectExtraction(data.transcript)
        }
      } else {
        setRecordingStatus(`Error: ${data.error || 'Could not transcribe uploaded file'}`)
      }
      
    } catch (error) {
      console.error('Error transcribing uploaded file:', error)
      setRecordingStatus('Error: Failed to transcribe uploaded file. Check if server is running.')
    } finally {
      setIsTranscribing(false)
      setIsUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const transcribeAudio = async (audioBlob) => {
    setIsTranscribing(true)
    setRecordingStatus('Transcribing audio with Bhashini API...')
    
    try {
      const formData = new FormData()
      const mimeType = audioBlob.type || 'audio/webm'
      let extension = 'webm'
      
      if (mimeType.includes('webm')) extension = 'webm'
      else if (mimeType.includes('ogg')) extension = 'ogg'
      else if (mimeType.includes('mp4')) extension = 'm4a'
      else if (mimeType.includes('mpeg')) extension = 'mp3'
      
      formData.append('audio', audioBlob, `recording.${extension}`)
      
      const response = await fetch('http://localhost:5002/transcribe-audio', {
        method: 'POST',
        body: formData
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.success && data.transcript) {
        // Update the transcript first
        onTranscriptUpdate(data.transcript)
        setRecordingStatus(`Transcription completed! Auto-extracting location...`)
        
        // Directly extract location using the transcript text
        if (onDirectExtraction) {
          onDirectExtraction(data.transcript)
        }
      } else {
        setRecordingStatus(`Error: ${data.error || 'Could not transcribe audio'}`)
      }
      
    } catch (error) {
      console.error('Error transcribing audio:', error)
      setRecordingStatus('Error: Failed to transcribe audio. Check if server is running.')
    } finally {
      setIsTranscribing(false)
    }
  }

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        <button
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isTranscribing || isUploading}
          style={{
            flex: 1,
            padding: '10px 12px',
            backgroundColor: isRecording ? '#dc2626' : (isTranscribing || isUploading ? '#9ca3af' : '#059669'),
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: isTranscribing || isUploading ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          {isRecording ? (
            <>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: 'white',
                borderRadius: '2px'
              }} />
              Stop
            </>
          ) : isTranscribing ? (
            <>
              <div style={{
                width: '14px',
                height: '14px',
                border: '2px solid transparent',
                borderTop: '2px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              Processing...
            </>
          ) : (
            <>
              <div style={{
                width: '10px',
                height: '10px',
                backgroundColor: 'white',
                borderRadius: '50%'
              }} />
              Record
            </>
          )}
        </button>
        
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isTranscribing || isUploading || isRecording}
          style={{
            flex: 1,
            padding: '10px 12px',
            backgroundColor: isTranscribing || isUploading || isRecording ? '#9ca3af' : '#7c3aed',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: isTranscribing || isUploading || isRecording ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          {isUploading ? (
            <>
              <div style={{
                width: '14px',
                height: '14px',
                border: '2px solid transparent',
                borderTop: '2px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              Uploading...
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7,10 12,15 17,10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Upload Audio
            </>
          )}
        </button>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".wav,.mp3,.ogg,.webm,.m4a,.aac,audio/*"
          style={{ display: 'none' }}
          onChange={handleFileUpload}
        />
      </div>
      
      {recordingStatus && (
        <div style={{
          padding: '8px 12px',
          backgroundColor: recordingStatus.includes('Error') ? '#fef2f2' : 
                         recordingStatus.includes('Recording') ? '#fef3c7' : 
                         recordingStatus.includes('Uploading') ? '#f3e8ff' : 
                         recordingStatus.includes('Auto-extracting') ? '#f0fdf4' : '#f0f9ff',
          color: recordingStatus.includes('Error') ? '#dc2626' : 
                 recordingStatus.includes('Recording') ? '#d97706' : 
                 recordingStatus.includes('Uploading') ? '#7c3aed' : 
                 recordingStatus.includes('Auto-extracting') ? '#065f46' : '#0369a1',
          borderRadius: '6px',
          fontSize: '12px',
          border: `1px solid ${recordingStatus.includes('Error') ? '#fecaca' : 
                             recordingStatus.includes('Recording') ? '#fed7aa' : 
                             recordingStatus.includes('Uploading') ? '#e9d5ff' : 
                             recordingStatus.includes('Auto-extracting') ? '#bbf7d0' : '#bae6fd'}`
        }}>
          {recordingStatus}
        </div>
      )}
    </div>
  )
}

export default AudioControls