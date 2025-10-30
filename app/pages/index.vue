<template>
    <div
      class="text-white  flex flex-col gap-16">
      <HomeHeroHeader />
      <PageContainer>
        <CharactersListing />
        <EpisodeListing />
      </PageContainer>

    </div>
</template>

<script lang="ts" setup>
  import CharactersListing from '@/components/CharactersListing/index.vue'
  import EpisodeListing from '@/components/EpisodeListing/index.vue'

  useHead({
    title: `Rick and Morty - API`,
  });  
</script>

