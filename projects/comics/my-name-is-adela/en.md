<script setup>
    import { ref } from 'vue'
    import { withBase } from 'vitepress';
    const basePath = "/img/comics/my-name-is-adela/en/";
    const pages_01 = ref([
        { imagePath: basePath + "page_01_01", alt: "comics page" },
        { imagePath: basePath + "page_01_02", alt: "comics page" },
        { imagePath: basePath + "page_01_03", alt: "comics page" },
        { imagePath: basePath + "page_01_04", alt: "comics page" }
    ]);
    const pages_02 = ref([
        { imagePath: basePath + "page_02_01", alt: "comics page" },
        { imagePath: basePath + "page_02_02", alt: "comics page" },
        { imagePath: basePath + "page_02_03", alt: "comics page" },
        { imagePath: basePath + "page_02_04", alt: "comics page" },
        { imagePath: basePath + "page_02_05", alt: "comics page" },
        { imagePath: basePath + "page_02_06", alt: "comics page" },
        { imagePath: basePath + "page_02_07", alt: "comics page" },
        { imagePath: basePath + "page_02_08", alt: "comics page" },
        { imagePath: basePath + "page_02_09", alt: "comics page" }
    ]);
    const pages_03 = ref([
        { imagePath: basePath + "page_03_01", alt: "comics page" },
        { imagePath: basePath + "page_03_02", alt: "comics page" },
        { imagePath: basePath + "page_03_03", alt: "comics page" }
    ]);
    const pages_04 = ref([
        { imagePath: basePath + "page_04_01", alt: "comics page" },
        { imagePath: basePath + "page_04_02", alt: "comics page" },
        { imagePath: basePath + "page_04_03", alt: "comics page" },
        { imagePath: basePath + "page_04_04", alt: "comics page" },
        { imagePath: basePath + "page_04_05", alt: "comics page" },
        { imagePath: basePath + "page_04_06", alt: "comics page" },
        { imagePath: basePath + "page_04_07", alt: "comics page" },
        { imagePath: basePath + "page_04_08", alt: "comics page" },
        { imagePath: basePath + "page_04_09", alt: "comics page" }
    ]);
</script>

# My name is Adela | Comics [EN]

[Russian version](./ru.md)

## Part I

<div class="gallery">
  <picture v-for="page in pages_01" :key="page.name">
    <source :srcset="page.imagePath + '.jxl'" type="image/jxl">
    <img :src="page.imagePath + '.webp'" :alt="page.alt" loading="lazy">
  </picture>
</div>

## Part II

<div class="gallery">
  <picture v-for="page in pages_02" :key="page.name">
    <source :srcset="page.imagePath + '.jxl'" type="image/jxl">
    <img :src="page.imagePath + '.webp'" :alt="page.alt" loading="lazy">
  </picture>
</div>

## Part III

<div class="gallery">
  <picture v-for="page in pages_03" :key="page.name">
    <source :srcset="page.imagePath + '.jxl'" type="image/jxl">
    <img :src="page.imagePath + '.webp'" :alt="page.alt" loading="lazy">
  </picture>
</div>

## Part IV

<div class="gallery">
  <picture v-for="page in pages_04" :key="page.name">
    <source :srcset="page.imagePath + '.jxl'" type="image/jxl">
    <img :src="page.imagePath + '.webp'" :alt="page.alt" loading="lazy">
  </picture>
</div>


<style>

    .gallery {
        display: flex;
        gap: 8px;
    }

</style>