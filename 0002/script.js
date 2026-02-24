const audioContext = new AudioContext
const NOTE_DETAILS = [
    { note: "C", key: "Z", frequency: 261.626 , active:false },
    { note: "Db", key: "S", frequency: 277.183 , active:false},
    { note: "D", key: "X", frequency: 293.665 , active:false},
    { note: "Eb", key: "D", frequency: 311.127 , active:false},
    { note: "E", key: "C", frequency: 329.628 , active:false},
    { note: "F", key: "V", frequency: 349.228 , active:false},
    { note: "Gb", key: "G", frequency: 369.994 , active:false},
    { note: "G", key: "B", frequency: 391.995 , active:false},
    { note: "Ab", key: "H", frequency: 415.305 , active:false},
    { note: "A", key: "N", frequency: 440 , active:false},
    { note: "Bb", key: "J", frequency: 466.164 , active:false},
    { note: "B", key: "M", frequency: 493.883, active:false }
  ]


document.addEventListener("keydown", e => {
    if (e.repeat) return
    const note_detail  = getNoteDetail(e.code)
    if (note_detail ==null) return
    note_detail.active = true
    playNotes()
})

document.addEventListener("keyup" , e =>{
    if (e.repeat) return
    const note_detail  = getNoteDetail(e.code)
    if (note_detail ==null)return
    note_detail.active = false
    if (note_detail.oscillator != null){
        note_detail.oscillator.stop()
        note_detail.oscillator.disconnect()
        note_detail.oscillator = null
     
    }
    playNotes()
    
})

function getNoteDetail(keycode){
    return NOTE_DETAILS.find( n => `Key${n.key}` === keycode)
}
function playNotes(){
    NOTE_DETAILS.forEach(n => {
        const keyelement = document.querySelector(`[data-note="${n.note}"]`)
        keyelement.classList.toggle("active", n.active)
    })
    const activeNote = NOTE_DETAILS.filter(n => n.active)
    const gain = 0.2
    activeNote.forEach( n =>{
        startNote(n , gain)
    })
}

function startNote(n , gain) {
    if (n.oscillator !=null) return 
    const gainNode = audioContext.createGain()
    gainNode.gain.value = gain
    const oscillator = audioContext.createOscillator()
    oscillator.frequency.value = n.frequency
    oscillator.type = "sine"
    oscillator.connect(gainNode).connect(audioContext.destination)
    oscillator.start()
    n.oscillator = oscillator
}
