---
layout: default
title: "Photos"
permalink: "/photos/"
photos_1:
  - file: DSC02983.JPG
    caption: Orange oyster.
  - file: DSC01890.JPG
    caption: View from Claremont Canyon.
  - file: DSC00896.JPG
    caption: Lake Luella.
  - file: DSC09061.JPG
    caption: Wood duck.
  - file: DSC08341.JPG
    caption: Eurasian collared doves.
  - file: DSC08942.JPG
    caption: Mallards.
  - file: DSC08068.JPG
    caption: Barn swallow.
  - file: DSC06510.JPG
    caption: Cliff swallows.
  - file: DSC06274.JPG
    caption: Green heron.
  - file: DSC05562.JPG
    caption: Great egret.
  - file: DSC03684.JPG
    caption: California bay laurel stump sprouts.
  - file: DSC04416.JPG
    caption: Great egret.
  - file: DSC04080.jpg
    caption: California poppy surrounded by California goldfields.
  - file: DSC02366.JPG
    caption: Hybrid mallard.
photos_2:
  - file: DSC02917.JPG
    caption: Briones Regional Park.
  - file: DSC02192.JPG
    caption: Velvet foot.
  - file: DSC02031.JPG
    caption: Scurfy twiglet, probably.
  - file: DSC08817.JPG
    caption: Great blue heron.
  - file: DSC00568.JPG
    caption: Upper Canyon Creek Lake.
  - file: DSC08199.JPG
    caption: Variable checkerspot.
  - file: DSC06478.JPG
    caption: Western sandpipers.
  - file: DSC05966.JPG
    caption: Giant vetch.
  - file: DSC06288.JPG
    caption: Trash can in Lake Cunningham.
  - file: DSC06051.JPG
    caption: Flying dog and rainbow Crocs.
  - file: DSC05306.JPG
    caption: Monarch butterfly.
  - file: DSC05435.JPG
    caption: Anna's hummingbird.
  - file: DSC05170.JPG
    caption: Harold A. Miller Marine Biology Library.
  - file: DSC01951.JPG
    caption: View atop San Bruno Mountain.
  - file: DSC05740.JPG
    caption: Gate.
  - file: DSC01142.JPG
    caption: American white pelican.
photos_3:
  - file: DSC02855.JPG
    caption: Stubble rosegill.
  - file: DSC02100.JPG
    caption: <i>Armillaria sinapina</i>.
  - file: DSC09670.JPG
    caption: Banana slug.
  - file: DSC00851.JPG
    caption: Checker lily.
  - file: DSC04267.JPG
    caption: Northern mockingbird.
  - file: DSC04336.JPG
    caption: American white pelican.
  - file: DSC03242.JPG
    caption: Sequoia, the bald eagle.
  - file: DSC03490.JPG
    caption: Northern elephant seal.
  - file: DSC02528.JPG
    caption: Red-winged blackbird.
  - file: DSC02650.JPG
    caption: Bald eagle.
  - file: DSC02820.JPG
    caption: My professor at Felt Lake.
  - file: DSC02428.JPG
    caption: Enchanted tree.
  - file: DSC02913.JPG
    caption: Painted lady.
  - file: DSC00580.JPG
    caption: Red-tailed hawk.
  - file: DSC00650.JPG
    caption: Western bluebird.
  - file: DSC00751.JPG
    caption: California ground squirrels.
---

{% include heading.html heading=page.title %}

<style>
  .gallery {
    display: flex;
    transition: .3s;
    left: 50%;
    margin-left: calc(-1 * (50vw - (50vw - 50%)));
    margin-right: calc(-1 * (50vw - (50vw - 50%)));
    max-width: calc(100vw - (100vw - 100%));
    right: 50%;
    width: 100vw;
    position: relative;
    
  }

  .gallery .column {
    display: flex;
    flex-direction: column;
    width: calc(100% / 3);
  }
  
  .gallery .thumb {
    position: relative;
  }

  .gallery .img_container {
    overflow: hidden;

    /* &:hover {
			.gallery__caption {
				opacity: 1;
			}
		} */
  }

  .gallery .img_container:hover .cptn {
    opacity: 1;
  }
  
  .gallery .img {
    display: block;
    width: 100%;
    transition: .3s;
    margin-bottom: 0;
  }

  .gallery .img:hover {
    transform: scale(1.1);
  }
  
  .gallery .img_container .cptn {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    color: white;
    opacity: 0;
    background: linear-gradient(0deg, rgba(0, 0, 0, .5) 0%, rgba(255, 255 ,255 , 0) 100%);
    transition: .3s;
  }
</style>

<div class="gallery space-x-1 md:space-x-3">
  <div class="column space-y-1 md:space-y-3">
    {% for photo in page.photos_1 %}
      <div class="img_container">
        <figure class="thumb">
          <img src="/assets/images/photos/{{ photo.file }}" alt="photo" class="img">
          <figcaption class="cptn p-3 md:p-6 text-sm md:text-base">{{ photo.caption }}</figcaption>
        </figure>
      </div>
    {% endfor %}
  </div>
  <div class="column space-y-1 md:space-y-3">
    {% for photo in page.photos_2 %}
      <div class="img_container">
        <figure class="thumb">
          <img src="/assets/images/photos/{{ photo.file }}" alt="photo" class="img">
          <figcaption class="cptn p-3 md:p-6 text-sm md:text-base">{{ photo.caption }}</figcaption>
        </figure>
      </div>
    {% endfor %}
  </div>
  <div class="column space-y-1 md:space-y-3">
    {% for photo in page.photos_3 %}
      <div class="img_container">
        <figure class="thumb">
          <img src="/assets/images/photos/{{ photo.file }}" alt="photo" class="img">
          <figcaption class="cptn p-3 md:p-6 text-sm md:text-base">{{ photo.caption }}</figcaption>
        </figure>
      </div>
    {% endfor %}
  </div>
</div>
