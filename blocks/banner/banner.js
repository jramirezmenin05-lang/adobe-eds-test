export default function decorate(block) {
  const rows = [...block.children];

  const getCell = (index) =>
    rows[index]?.querySelector(':scope > div');

  const getText = (index) =>
    getCell(index)?.textContent.trim() || '';

  const getImage = (index) =>
    getCell(index)?.querySelector('img');

  const getLink = (index) =>
    getCell(index)?.querySelector('a');

  /*
   * Read authored content
   */
  const tagline = getText(0);
  const title = getText(1);
  const description = getText(2);

  const ctaCell = getCell(3);
  const ctaText = ctaCell?.textContent.trim() || '';
  const ctaLink = getLink(3)?.href || '';

  const desktopImage = getImage(4);
  const tabletImage = getImage(5);
  const mobileImage = getImage(6);

  const alignment = getText(7);
  const variation = getText(8);

  const videoId = getText(9);
  const videoMp4 = getText(10);
  const videoWebm = getText(11);
  const videoOgg = getText(12);

  /*
   * Determine hero type
   */
  const hasImages = desktopImage || tabletImage || mobileImage;
  const hasLoopVideo = videoMp4 || videoWebm || videoOgg;
  const hasVideoModal = videoId;

  /*
   * Variations
   */
  if (variation) {
    block.classList.add(`banner-${variation}`);
  }

  if (alignment) {
    block.classList.add(`banner-${alignment}`);
  }

  /*
   * Clear authored markup
   */
  block.textContent = '';

  /*
   * Main structure
   */
  const container = document.createElement('div');
  container.className = 'banner-container';

  const content = document.createElement('div');
  content.className = 'banner-content';

  /*
   * Tagline
   */
  if (tagline) {
    const element = document.createElement('h3');

    element.className = 'tagline';
    element.textContent = tagline;

    content.append(element);
  }

  /*
   * Title
   */
  if (title) {
    const element = document.createElement('h1');

    element.className = 'title';
    element.textContent = title;

    content.append(element);
  }

  /*
   * Description
   */
  if (description) {
    const element = document.createElement('div');

    element.className = 'description';
    element.innerHTML = description;

    content.append(element);
  }

  /*
   * CTA
   */
  if (ctaText && ctaLink) {
    const button = document.createElement('a');

    button.className = 'banner-cta';
    button.href = ctaLink;
    button.textContent = ctaText;

    content.append(button);
  }

  /*
   * Media
   */
  const media = document.createElement('div');
  media.className = 'banner-media';

  if (hasLoopVideo) {
    createLoopVideo(media, {
      mp4: videoMp4,
      webm: videoWebm,
      ogg: videoOgg,
    });
  } else if (hasImages) {
    createPicture(media, {
      desktop: desktopImage,
      tablet: tabletImage,
      mobile: mobileImage,
    });
  }

  container.append(content);
  container.append(media);

  block.append(container);

  /*
   * Video modal
   */
  if (hasVideoModal) {
    createVideoModal(block, videoId);
  }
}


function createPicture(container, images) {
  const picture = document.createElement('picture');

  if (images.mobile) {
    const source = document.createElement('source');

    source.media = '(max-width: 480px)';
    source.srcset = images.mobile.src;

    picture.append(source);
  }

  if (images.tablet) {
    const source = document.createElement('source');

    source.media = '(max-width: 768px)';
    source.srcset = images.tablet.src;

    picture.append(source);
  }

  if (images.desktop) {
    const image = document.createElement('img');

    image.src = images.desktop.src;
    image.alt = images.desktop.alt || '';

    picture.append(image);
  }

  container.append(picture);
}


function createLoopVideo(container, videos) {
  const video = document.createElement('video');

  video.autoplay = true;
  video.loop = true;
  video.muted = true;
  video.playsInline = true;

  if (videos.mp4) {
    const source = document.createElement('source');

    source.src = videos.mp4;
    source.type = 'video/mp4';

    video.append(source);
  }

  if (videos.webm) {
    const source = document.createElement('source');

    source.src = videos.webm;
    source.type = 'video/webm';

    video.append(source);
  }

  if (videos.ogg) {
    const source = document.createElement('source');

    source.src = videos.ogg;
    source.type = 'video/ogg';

    video.append(source);
  }

  container.append(video);
}


function createVideoModal(block, videoId) {
  const modal = document.createElement('div');

  modal.className = 'video-modal';

  modal.innerHTML = `
    <div class="video-close">
      <button type="button" aria-label="Close video">
        <span class="iconfont close"></span>
      </button>
    </div>

    <div class="video-content">
      <iframe
        src="https://www.youtube.com/embed/${videoId}"
        title="Video"
        allow="autoplay; encrypted-media"
        allowfullscreen>
      </iframe>
    </div>
  `;

  block.append(modal);
}