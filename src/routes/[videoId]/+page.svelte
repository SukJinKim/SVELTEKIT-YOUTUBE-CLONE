<script lang="ts">
    import Channelnfo from "$lib/components/Channelnfo.svelte";
    import Comments from "$lib/components/Comments.svelte";
    import RecommendedVideos from "$lib/components/RecommendedVideos.svelte";
    import VideoDescription from "$lib/components/VideoDescription.svelte";

    let videoId = '';
</script>

<iframe
	class="w-full h-[480px]"
	src={`https://www.youtube.com/embed/${videoId}`}
	title="YouTube video player"
	frameborder="0"
	allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
	allowfullscreen
>
</iframe>

<div class="max-w-[1200px] px-2 w-full mx-auto py-2">
	<h1 class="text-xl font-semibold capitalize">
        svelte rules
    </h1>
    <div class="flex flex-col md:flex-row gap-10 items-start">
		<div class="flex-1">
            <Channelnfo />
            <VideoDescription />
            <Comments />
        </div>
        <RecommendedVideos/>
    </div>
</div>