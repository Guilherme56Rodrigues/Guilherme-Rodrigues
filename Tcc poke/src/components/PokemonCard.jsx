import React, { useEffect, useRef, useState } from 'react';

const PokemonCard = ({ image, colorShift, onClick, isSelected, isCorrect, showResult }) => {
  const canvasRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!image) return;
    
    // Se não tem colorShift, é o shiny verdadeiro - apenas marca como carregado
    if (!colorShift) {
      setImageLoaded(true);
      return;
    }
    
    // Se tem colorShift, processa a imagem no canvas
    if (!canvasRef.current) return;
    
    setImageLoaded(false); // Reset antes de processar
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const img = new Image();
    
    img.crossOrigin = "anonymous";
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpa o canvas
      ctx.drawImage(img, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];
        
        // Só modifica pixels visíveis (não transparentes)
        if (a > 0 && (r > 10 || g > 10 || b > 10)) {
          data[i] = Math.min(255, Math.max(0, r + colorShift.r));
          data[i + 1] = Math.min(255, Math.max(0, g + colorShift.g));
          data[i + 2] = Math.min(255, Math.max(0, b + colorShift.b));
        }
      }
      
      ctx.putImageData(imageData, 0, 0);
      setImageLoaded(true);
    };
    
    img.onerror = () => {
      console.error('Erro ao carregar imagem:', image);
      setImageLoaded(true);
    };
    
    img.src = image;
    
  }, [image, colorShift]);

  const getCardStyle = () => {
    if (!showResult) return 'pokemon-card';
    if (isSelected && isCorrect) return 'pokemon-card correct';
    if (isSelected && !isCorrect) return 'pokemon-card incorrect';
    if (isCorrect) return 'pokemon-card correct-answer';
    return 'pokemon-card';
  };

  return (
    <div 
      className={getCardStyle()} 
      onClick={onClick}
      style={{ cursor: showResult ? 'default' : 'pointer' }}
    >
      {colorShift ? (
        <canvas 
          ref={canvasRef} 
          style={{ 
            imageRendering: 'pixelated', 
            maxWidth: '150px', 
            maxHeight: '150px',
            width: '100%',
            height: 'auto',
            display: imageLoaded ? 'block' : 'none'
          }} 
        />
      ) : (
        <img 
          src={image} 
          alt="Pokemon Shiny" 
          style={{ 
            imageRendering: 'pixelated',
            maxWidth: '150px',
            maxHeight: '150px',
            width: '100%',
            height: 'auto'
          }} 
        />
      )}
      
      {showResult && isSelected && (
        <div className="result-badge">
          {isCorrect ? '✓' : '✗'}
        </div>
      )}
    </div>
  );
};

export default PokemonCard;