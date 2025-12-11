
    // Lista de zoeiras leves — mantenha em tom de brincadeira
    const roasts = [
      'Chá de cadeira: campeão só de esperar...',
      'Palmeiras: grande no coração, pequeno no placar!',
      'Coleção de vice‑campeonatos: vem completa!',
      'A torcida pediu VAR... o VAR pediu desculpas.',
      'Sino tocou? Não, é só mais um quase.',
      'História de amor: o palmeirense e a esperança eterna.'
    ]

    const btn = document.getElementById('btnRoast')
    const text = document.getElementById('roastText')
    const reset = document.getElementById('btnReset')

    btn.addEventListener('click', ()=>{
      const pick = roasts[Math.floor(Math.random()*roasts.length)]
      text.textContent = pick
      spawnConfetti(18)
    })

    reset.addEventListener('click', ()=>{
      text.textContent = 'Clique em "Gerar Zuera" para aparecer a frase zueira aleatória — escolha com leveza 😜'
      clearConfetti()
    })

    // confetti simples
    function spawnConfetti(n){
      const root = document.getElementById('confetti')
      for(let i=0;i<n;i++){
        const el = document.createElement('i')
        el.style.left = (Math.random()*100)+'%'
        el.style.top = (-20 - Math.random()*20)+'vh'
        el.style.width = (6 + Math.random()*10)+'px'
        el.style.height = (8 + Math.random()*12)+'px'
        el.style.background = ['#ff3b3b','#ffd166','#4ad9a6','#7cc7ff'][Math.floor(Math.random()*4)]
        el.style.borderRadius = (Math.random()*50)+'%'
        el.style.animationDuration = (4 + Math.random()*3)+'s'
        el.style.opacity = 0.95
        root.appendChild(el)
        // remover depois de 6s
        setTimeout(()=> root.removeChild(el), 7000)
      }
    }

    function clearConfetti(){
      document.getElementById('confetti').innerHTML = ''
    }
