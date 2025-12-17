import './ImageGallery.css';

const ImageGallery = ({ device }) => {
    // Generate images for each device - we have 5 iPhone screenshots
    const imageCount = 5;
    const images = Array.from({ length: imageCount }, (_, i) => i + 1);

    if (device === 'android') {
        return (
            <div className="coming-soon">
                <div className="coming-soon-icon">🤖</div>
                <h3>Android Version Coming Soon!</h3>
                <p>We're working hard to bring the Age Calculator app to Android. Stay tuned for updates!</p>
            </div>
        );
    }

    return (
        <div className="image-gallery">
            {images.map((num) => (
                <div key={num} className="gallery-image">
                    <img
                        src={`/images/${device}/${num}.png`}
                        alt={`Age Calculator ${device} screenshot ${num}`}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = `
                <div class="placeholder-image">
                  <span class="placeholder-icon">${device === 'iphone' ? '📱' : '📱'}</span>
                  <span class="placeholder-text">Screenshot ${num}</span>
                </div>
              `;
                        }}
                    />
                </div>
            ))}
        </div>
    );
};

export default ImageGallery;
