<template>
    <header class="gap-4 flex items-center">
        <h2 class="font-bold text-size-2xl ">{{title}}</h2>
        <button class="flex gap-2 p-2 bg-[#313234] rounded-[32px] text-white border-none items-center"> 
            <IconsSquaresFour/> 
            Ver todos
        </button>
    </header>
</template>

<script setup> 
    const props = defineProps({
        title: {
            type: String,
            required: true
        }
    });
</script>