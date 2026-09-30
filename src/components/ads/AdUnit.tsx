'use client';

export function AdUnit({ type = 'section', className = '' }: { type?: 'top' | 'side' | 'bottom' | 'section', className?: string }) {
  
  const renderIframe = (key: string, width: number, height: number, customClass: string) => {
    return (
      <div className={`flex justify-center items-center ${customClass}`}>
        <iframe 
          src={`/api/ad?key=${key}&w=${width}&h=${height}`} 
          width={width} 
          height={height} 
          style={{ border: 'none', overflow: 'hidden' }}
          scrolling="no"
          title="Advertisement"
        />
      </div>
    );
  };

  if (type === 'top') {
    return (
      <div className={`w-full flex justify-center ${className}`}>
        {/* Desktop: 728x90 */}
        {renderIframe('3691b633af07b92ce70c88df7827967e', 728, 90, 'hidden md:flex')}
        {/* Mobile: 320x50 */}
        {renderIframe('9fcd57b4b3b1658593729f592710e9da', 320, 50, 'flex md:hidden')}
      </div>
    );
  }

  if (type === 'side') {
    return (
      <div className={`w-full flex justify-center ${className}`}>
        {/* Desktop: 160x600, Mobile: hidden completely */}
        {renderIframe('80fac3fa613eabe8f83d9941bd144060', 160, 600, 'hidden xl:flex')}
      </div>
    );
  }

  if (type === 'bottom') {
    return (
      <div className={`w-full flex justify-center ${className}`}>
        {/* Desktop & Mobile both: 300x250 */}
        {renderIframe('b819317f4bbbd69e0663bb7325142213', 300, 250, 'flex')}
      </div>
    );
  }

  if (type === 'section') {
    return (
      <div className={`w-full flex justify-center ${className}`}>
        {/* Desktop: 728x90 */}
        {renderIframe('3691b633af07b92ce70c88df7827967e', 728, 90, 'hidden md:flex')}
        {/* Mobile: 300x250 */}
        {renderIframe('b819317f4bbbd69e0663bb7325142213', 300, 250, 'flex md:hidden')}
      </div>
    );
  }

  return null;
}
