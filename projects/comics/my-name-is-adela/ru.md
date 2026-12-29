<script setup>
    import { ref } from 'vue'
    import { withBase } from 'vitepress';
    const basePath = "/img/comics/my-name-is-adela/ru/";
    const pages_01 = [
        { imagePath: basePath + "page_01_01", alt: "comics page" },
        { imagePath: basePath + "page_01_02", alt: "comics page" },
        { imagePath: basePath + "page_01_03", alt: "comics page" },
        { imagePath: basePath + "page_01_04", alt: "comics page" }
    ];
    const pages_02 = [
        { imagePath: basePath + "page_02_01", alt: "comics page" },
        { imagePath: basePath + "page_02_02", alt: "comics page" },
        { imagePath: basePath + "page_02_03", alt: "comics page" },
        { imagePath: basePath + "page_02_04", alt: "comics page" },
        { imagePath: basePath + "page_02_05", alt: "comics page" },
        { imagePath: basePath + "page_02_06", alt: "comics page" },
        { imagePath: basePath + "page_02_07", alt: "comics page" },
        { imagePath: basePath + "page_02_08", alt: "comics page" },
        { imagePath: basePath + "page_02_09", alt: "comics page" }
    ];
    const pages_03 = [
        { imagePath: basePath + "page_03_01", alt: "comics page" },
        { imagePath: basePath + "page_03_02", alt: "comics page" },
        { imagePath: basePath + "page_03_03", alt: "comics page" }
    ];
    const pages_04 = [
        { imagePath: basePath + "page_04_01", alt: "comics page" },
        { imagePath: basePath + "page_04_02", alt: "comics page" },
        { imagePath: basePath + "page_04_03", alt: "comics page" },
        { imagePath: basePath + "page_04_04", alt: "comics page" },
        { imagePath: basePath + "page_04_05", alt: "comics page" },
        { imagePath: basePath + "page_04_06", alt: "comics page" },
        { imagePath: basePath + "page_04_07", alt: "comics page" },
        { imagePath: basePath + "page_04_08", alt: "comics page" },
        { imagePath: basePath + "page_04_09", alt: "comics page" }
    ];
    const mergedPages = ref([...pages_01, ...pages_02, ...pages_03, ...pages_04]);
</script>

# Меня зовут Адела | Комикс [RU]

[English version](./en.md)

Спасибо тем, кто помог мне с переводом:
- Татьяне Симоненко - перевод
- Валентине Егоровой - перевод
- Владу Хрисанову - вычитка

<div class="gallery">
  <picture v-for="page in mergedPages" :key="page.name">
    <source :srcset="page.imagePath + '.jxl'" type="image/jxl">
    <img :src="page.imagePath + '.webp'" :alt="page.alt" loading="lazy">
  </picture>
</div>


<style>

    .gallery {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .gallery picture{
        width: calc(100%/4 - 8px);
    }


    @media (max-width: 768px) {
        .gallery picture{
            width: calc(100%/2 - 8px);
        }
    }
</style>